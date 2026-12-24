"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from "react";

import { RESIZING } from "./resize-handle.constants";
import type {
  CurrentWidth,
  ResizableWidth,
  ResizeEdge,
} from "./resize-handle.types";
import {
  keyTarget,
  saveWidth,
  settleStyles,
  setWidth,
  showSavedWidth,
  startDrag,
} from "./resize-handle.utils";

/*
 * A width lives in a CSS variable on `<html>`, where `WidthScript` puts the saved one before the first paint. React
 * only reads it back, for the handle's value.
 */
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** The chosen width in rem, or `null` at the default. */
const readWidth = ({ variable }: ResizableWidth) =>
  parseFloat(document.documentElement.style.getPropertyValue(variable)) || null;

/** Shows a width, in rem, without saving it. `null` goes back to the default. */
const applyWidth = (width: ResizableWidth, chosen: number | null) => {
  setWidth(width, chosen, document.documentElement.style);
  listeners.forEach((listener) => listener());
};

/** A change made in one go, with no motion. */
const changeWidth = (width: ResizableWidth, chosen: number | null) => {
  applyWidth(width, chosen);
  saveWidth(width, chosen);
  settleStyles(document.documentElement);
};

const remInPx = () =>
  parseFloat(getComputedStyle(document.documentElement).fontSize);

const currentWidth = (
  handle: HTMLElement,
  width: ResizableWidth,
): CurrentWidth => ({
  width: (handle.parentElement?.getBoundingClientRect().width ?? 0) / remInPx(),
  chosen: readWidth(width) ?? width.default,
});

/** The width to report, and the handlers that change it by drag, key and double-click. */
export function useResizeHandle(edge: ResizeEdge, width: ResizableWidth) {
  const chosen = useSyncExternalStore(
    subscribe,
    () => readWidth(width),
    () => null,
  );
  /** The last press, which stays after its end for the double-click to ask about. */
  const drag = useRef<ReturnType<typeof startDrag> | null>(null);
  const endDrag = useCallback(() => drag.current?.end(), []);

  // The handle can go in the middle of a drag, when a shortcut closes its panel. In a layout effect, so the width is
  // saved before `useTurnWidth` gives the variable to another panel.
  useLayoutEffect(() => endDrag, [endDrag]);

  // A narrow window holds the width back. With motion on, each step of a window's resize would restart it, and the edge would stall.
  useEffect(() => {
    const onWindowResize = () => settleStyles(document.documentElement);
    window.addEventListener("resize", onWindowResize);
    return () => window.removeEventListener("resize", onWindowResize);
  }, []);

  const onPointerDown = (event: React.PointerEvent<HTMLElement>) => {
    if (event.button !== 0 || !event.isPrimary) return;
    // Keeps the drag going outside the window.
    event.currentTarget.setPointerCapture(event.pointerId);
    const press = {
      x: event.clientX,
      ...currentWidth(event.currentTarget, width),
    };
    drag.current = startDrag(edge, width, press, {
      apply: (rem) => {
        document.documentElement.toggleAttribute(RESIZING, true);
        applyWidth(width, rem);
      },
      read: () => readWidth(width),
      finish: () => document.documentElement.toggleAttribute(RESIZING, false),
    });
  };

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) =>
    drag.current?.move(event.clientX, remInPx());

  // Stops the drag from selecting text.
  const onMouseDown = (event: React.MouseEvent) => event.preventDefault();

  // The browser also calls it a double-click when the second press was a drag.
  const onDoubleClick = () => {
    if (!drag.current?.hasMoved()) changeWidth(width, null);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    // Alt and an arrow is the browser's Back.
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const current = currentWidth(event.currentTarget, width);
    const target = keyTarget(event.key, edge, width, current);
    if (target === null) return;
    event.preventDefault();
    changeWidth(width, target);
  };

  return {
    value: chosen ?? width.default,
    handlers: {
      onPointerDown,
      onPointerMove,
      // Comes after a release and after a cancelled drag.
      onLostPointerCapture: endDrag,
      onMouseDown,
      onDoubleClick,
      onKeyDown,
    },
  };
}

const never = () => () => {};

/** Puts a panel's default and saved widths in the variables it shares, before paint. Returns whether the server's HTML is still being hydrated. */
export function useTurnWidth(width: ResizableWidth) {
  useLayoutEffect(() => {
    showSavedWidth(width, document.documentElement.style);
    listeners.forEach((listener) => listener());
  }, [width]);

  return useSyncExternalStore(
    never,
    () => false,
    () => true,
  );
}
