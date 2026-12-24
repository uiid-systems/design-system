import {
  DRAG_THRESHOLD,
  KEY_STEP,
  RESIZING,
} from "./resize-handle.constants.ts";
import type {
  CurrentWidth,
  DragEffects,
  Press,
  ResizableWidth,
  ResizeEdge,
  WidthStyle,
} from "./resize-handle.types.ts";

/** Within the limits, to two decimals. */
export const toWidth = ({ min, max }: ResizableWidth, rem: number) =>
  Math.round(Math.min(max, Math.max(min, rem)) * 100) / 100;

/** A panel's width once its edge has moved right by `distance`, or left when that is negative. LTR only. */
export const moveEdge = (edge: ResizeEdge, from: number, distance: number) =>
  edge === "end" ? from + distance : from - distance;

/**
 * The width to choose when the edge is moved to `asked`. Narrowing goes by what is on screen. Anything else never lowers
 * the chosen width, so one the window holds back returns when the window grows.
 */
const chooseWidth = (
  width: ResizableWidth,
  current: CurrentWidth,
  asked: number,
) =>
  toWidth(
    width,
    asked < current.width ? asked : Math.max(asked, current.chosen),
  );

/** The width a drag asks for, from the press that started it to where the pointer is now. */
export const dragTarget = (
  edge: ResizeEdge,
  width: ResizableWidth,
  press: Press,
  clientX: number,
  remInPx: number,
) =>
  chooseWidth(
    width,
    press,
    moveEdge(edge, press.width, (clientX - press.x) / remInPx),
  );

/** A drag, from its press, which saves the width it leaves. Ending it a second time does nothing, since a release and an unmount can both end it. */
export function startDrag(
  edge: ResizeEdge,
  width: ResizableWidth,
  press: Press,
  { apply, read, finish }: DragEffects,
) {
  let moved = false;
  let ended = false;

  return {
    /** Whether the press became a drag. It still says so after the end. */
    hasMoved: () => moved,
    move: (clientX: number, remInPx: number) => {
      if (ended) return;
      if (!moved && Math.abs(clientX - press.x) < DRAG_THRESHOLD) return;
      moved = true;
      apply(dragTarget(edge, width, press, clientX, remInPx));
    },
    end: () => {
      if (ended) return;
      ended = true;
      if (!moved) return;
      saveWidth(width, read());
      finish();
    },
  };
}

/** Applies the styles as they are now with motion off. During a drag it is off already, and has to stay off. */
export const settleStyles = (
  root: Pick<Element, "hasAttribute" | "toggleAttribute"> & {
    getBoundingClientRect(): unknown;
  },
) => {
  if (root.hasAttribute(RESIZING)) return;
  root.toggleAttribute(RESIZING, true);
  root.getBoundingClientRect();
  root.toggleAttribute(RESIZING, false);
};

/** The width a key asks for, or `null` for a key the handle doesn't use. */
export function keyTarget(
  key: string,
  edge: ResizeEdge,
  width: ResizableWidth,
  current: CurrentWidth,
) {
  switch (key) {
    case "ArrowLeft":
      return chooseWidth(
        width,
        current,
        moveEdge(edge, current.width, -KEY_STEP),
      );
    case "ArrowRight":
      return chooseWidth(
        width,
        current,
        moveEdge(edge, current.width, KEY_STEP),
      );
    case "Home":
      return width.min;
    case "End":
      return width.max;
    default:
      return null;
  }
}

/** Saves a chosen width in rem. `null` forgets it, for the default. */
export function saveWidth(
  { storageKey }: ResizableWidth,
  chosen: number | null,
) {
  try {
    if (chosen === null) localStorage.removeItem(storageKey);
    else localStorage.setItem(storageKey, String(chosen));
  } catch {
    // Storage is blocked or full. The width still holds until a reload, or until its panel takes another turn with a shared variable.
  }
}

/** The saved width in rem, within the limits, or `null` for the default. */
export function savedWidth(width: ResizableWidth) {
  try {
    const saved = parseFloat(localStorage.getItem(width.storageKey) ?? "");
    return saved ? toWidth(width, saved) : null;
  } catch {
    // Storage is blocked.
    return null;
  }
}

/** Puts a chosen width, in rem, in its variable. `null` clears it, for the default. */
export const setWidth = (
  { variable }: ResizableWidth,
  chosen: number | null,
  style: WidthStyle,
) => {
  if (chosen === null) style.removeProperty(variable);
  else style.setProperty(variable, `${chosen}rem`);
};

/** Puts a panel's default and saved widths in variables that may still hold another panel's. */
export const showSavedWidth = (width: ResizableWidth, style: WidthStyle) => {
  if (width.defaultVariable)
    style.setProperty(width.defaultVariable, `${width.default}rem`);
  setWidth(width, savedWidth(width), style);
};

/** The source of the script that puts every saved width on `<html>`. It runs before any module has loaded, so it can't call the functions here. */
export const widthScript = (widths: ResizableWidth[]) => `{
  const widths = ${JSON.stringify(widths).replaceAll("<", "\\u003c")};
  const { style } = document.documentElement;
  for (const { defaultVariable, default: rem } of widths) {
    if (defaultVariable) style.setProperty(defaultVariable, rem + "rem");
  }
  try {
    for (const { variable, storageKey, min, max } of widths) {
      const width = parseFloat(localStorage.getItem(storageKey));
      if (width) style.setProperty(
        variable,
        Math.min(max, Math.max(min, width)) + "rem"
      );
    }
  } catch {}
}`;
