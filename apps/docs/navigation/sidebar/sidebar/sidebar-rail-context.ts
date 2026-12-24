"use client";

import { createContext, useContext } from "react";

/**
 * True for rows inside `SidebarContent` or `SidebarFooter` while the sidebar shows the rail: collapsed, or
 * holding a panel. Rows elsewhere, such as the rail flyout or a panel beside the rail, keep their labels.
 * A panel trigger also sets it for itself, so it follows the rail wherever it renders.
 */
export const SidebarRailContext = createContext(false);
SidebarRailContext.displayName = "SidebarRailContext";

export const useSidebarRail = () => useContext(SidebarRailContext);

export const railHidden = (rail: boolean) => ({
  "data-rail": rail ? "" : undefined,
  "aria-hidden": rail || undefined,
});
