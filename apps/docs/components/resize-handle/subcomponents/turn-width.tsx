"use client";

import { useTurnWidth } from "../resize-handle.hooks";
import type { TurnWidthProps } from "../resize-handle.types";
import { WidthScript } from "./width-script";

/**
 * For panels that show one at a time and share their variables. The panel on
 * show renders this, which puts its widths in them. `WidthScript` in `<head>`
 * can't know which panel that is, so one the server renders gets a script of
 * its own. Keep `width` the same object between renders.
 */
export const TurnWidth = ({ width }: TurnWidthProps) => {
  const hydrating = useTurnWidth(width);

  // React doesn't run a script it renders in the browser, and warns about it.
  return hydrating ? <WidthScript widths={[width]} /> : null;
};
TurnWidth.displayName = "TurnWidth";
