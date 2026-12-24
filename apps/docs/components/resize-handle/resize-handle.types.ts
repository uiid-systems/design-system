/** The vertical edge of the panel the handle sits on. */
export type ResizeEdge = "start" | "end";

/** A panel's width that the user can change and the browser remembers. Widths are in rem, so a saved one scales with the browser's font size. */
export interface ResizableWidth {
  /** The CSS variable on `<html>` that holds the chosen width. It is unset at the default, so the panel's CSS repeats that as its fallback. */
  variable: `--${string}`;
  /** A second variable, for the default, where panels take turns with `variable` and the CSS can't know which default applies. `TurnWidth` sets both. */
  defaultVariable?: `--${string}`;
  /** The `localStorage` key the chosen width is saved under. */
  storageKey: string;
  default: number;
  min: number;
  max: number;
}

/** A panel's width in rem before a change. A narrow window can hold `width`, on screen, below `chosen`. */
export interface CurrentWidth {
  width: number;
  chosen: number;
}

/** Where a drag started: the pointer's `clientX`, and the panel's width then. */
export interface Press extends CurrentWidth {
  x: number;
}

export interface DragEffects {
  /** Shows a width, in rem, as the pointer moves. */
  apply: (rem: number) => void;
  /** The chosen width in rem, or `null` at the default. A key can change it in the middle of a drag. */
  read: () => number | null;
  /** Comes once, after the save, at the end of a press that moved the edge. */
  finish: () => void;
}

export interface ResizeHandleProps {
  edge: ResizeEdge;
  width: ResizableWidth;
  /** What a screen reader calls the handle. */
  label: string;
}

export interface WidthScriptProps {
  widths: ResizableWidth[];
}

export interface TurnWidthProps {
  width: ResizableWidth;
}

/** What a width is put on: the `style` of `<html>`. */
export interface WidthStyle {
  setProperty(name: string, value: string): void;
  removeProperty(name: string): unknown;
}
