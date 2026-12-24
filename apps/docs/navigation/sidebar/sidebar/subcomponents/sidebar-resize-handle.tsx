"use client";

import { useEffectEvent, useLayoutEffect } from "react";

import { ResizeHandle } from "@/components/resize-handle";

import { SIDEBAR_WIDTH } from "../sidebar.constants";
import type { SidebarResizeHandleProps } from "../sidebar.types";

const HANDLE = '[data-slot="sidebar"] [data-slot="resize-handle"]';
const TOGGLE = '[data-slot="sidebar-toggle"]';

/** The sidebar's outer edge. `Sidebar` renders it for the main nav, and an open `SidebarPanel` for itself, as a direct child, which it measures. */
export const SidebarResizeHandle = ({
  width = SIDEBAR_WIDTH,
  label = "Resize sidebar",
  returnFocus,
}: SidebarResizeHandleProps) => {
  const onLeave = useEffectEvent(() => {
    if (!document.activeElement?.matches(HANDLE)) return;
    const target =
      returnFocus?.() ?? document.querySelector<HTMLElement>(TOGGLE);
    target?.focus();
  });

  // A key can collapse the sidebar or close the panel while the handle has focus, which would drop to the body as the handle goes.
  useLayoutEffect(() => () => onLeave(), []);

  return <ResizeHandle edge="end" width={width} label={label} />;
};
SidebarResizeHandle.displayName = "SidebarResizeHandle";
