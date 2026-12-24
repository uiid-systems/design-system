import type { ResizableWidth } from "@/components/resize-handle";

import { SIDEBAR_RAIL_WIDTH, SIDEBAR_WIDTH } from "./sidebar.constants.ts";

/**
 * A panel's width, in rem, saved under its id. Only the open panel's is on `<html>`, so every panel uses the same
 * variables. A limit it leaves out is the main nav's, or as far from the default as the main nav's is when that is
 * further out, so the panel can still be resized.
 */
export function panelWidth(
  value: string,
  defaultWidth?: number,
  minWidth?: number,
  maxWidth?: number,
): ResizableWidth {
  const start = Math.min(
    maxWidth ?? Infinity,
    Math.max(minWidth ?? 0, defaultWidth ?? SIDEBAR_WIDTH.default),
  );
  const narrower = SIDEBAR_WIDTH.default - SIDEBAR_WIDTH.min;
  const wider = SIDEBAR_WIDTH.max - SIDEBAR_WIDTH.default;

  return {
    variable: "--sidebar-panel-saved-width",
    defaultVariable: "--sidebar-panel-default-width",
    storageKey: `sidebar-panel-width:${value}`,
    default: start,
    min: minWidth ?? Math.min(SIDEBAR_WIDTH.min, start - narrower),
    max: maxWidth ?? Math.max(SIDEBAR_WIDTH.max, start + wider),
  };
}

/**
 * Whether the page keeps `minPageWidth` beside the open panel and the rail, all in rem. The main nav's own width doesn't
 * matter, since an open panel holds it at the rail. Nor does the CSS holding a wide panel back in a narrow window: that
 * leaves the page 24rem at most.
 */
export const hasRoomForPanel = (
  windowWidth: number,
  panel: number,
  minPageWidth: number,
) => windowWidth - SIDEBAR_RAIL_WIDTH - panel >= minPageWidth;
