"use client";

import { createContext } from "react";

export type SidebarGroupMode = "multiple" | "single";

export type SidebarContextValue = {
  /** The user's choice. A panel never changes it, so closing the panel returns to it. */
  collapsed: boolean;
  /** Whether the sidebar shows only the rail: while collapsed, and while a panel is open. */
  rail: boolean;
  setCollapsed(collapsed: boolean): void;
  toggleCollapsed(): void;
  openGroups: string[];
  setGroupOpen(id: string, open: boolean): void;
  groupMode: SidebarGroupMode;
  /** The open panel's id, or null for the main nav. */
  panel: string | null;
  setPanel(panel: string | null): void;
  /** Whether the window is narrow enough for the sidebar to lie over the page. There it has no rail of its own. */
  overlay: boolean;
  /** Whether the sidebar is open over the page. Always false in a wide window. */
  overlayOpen: boolean;
  setOverlayOpen(open: boolean): void;
};

export const SidebarContext = createContext<SidebarContextValue | null>(null);
SidebarContext.displayName = "SidebarContext";
