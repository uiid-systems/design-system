"use client";

import { useResizeHandle } from "./resize-handle.hooks";
import type { ResizeHandleProps } from "./resize-handle.types";

import styles from "./resize-handle.module.css";

/**
 * A panel's edge, to drag or to move with the arrow keys. Home and End go to
 * the narrowest and widest, and a double-click goes back to the default.
 *
 * Render it as a direct child of the panel, which it measures and whose edge
 * it sits on, so the panel needs a `position`. The panel's CSS takes its width
 * from the variable, and turns its motion off under `:root[data-resizing]`.
 * `WidthScript` restores the saved width. LTR only.
 */
export const ResizeHandle = ({ edge, width, label }: ResizeHandleProps) => {
  const { value, handlers } = useResizeHandle(edge, width);

  return (
    <div
      data-slot="resize-handle"
      data-edge={edge}
      role="separator"
      tabIndex={0}
      aria-label={label}
      aria-orientation="vertical"
      aria-valuenow={value}
      aria-valuemin={width.min}
      aria-valuemax={width.max}
      className={styles["resize-handle"]}
      {...handlers}
    />
  );
};
ResizeHandle.displayName = "ResizeHandle";
