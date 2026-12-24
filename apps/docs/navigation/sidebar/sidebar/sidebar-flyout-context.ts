"use client";

import type { Menu } from "@base-ui/react/menu";
import { createContext, useContext, type ReactNode } from "react";

export type SidebarFlyoutPayload = {
  id: string;
  label: string;
  children: ReactNode;
};

export type SidebarFlyoutContextValue = {
  handle: Menu.Handle<SidebarFlyoutPayload>;
};

/** Provided by `SidebarContent` in both states, so a trigger stays mounted as the sidebar expands. */
export const SidebarFlyoutContext =
  createContext<SidebarFlyoutContextValue | null>(null);
SidebarFlyoutContext.displayName = "SidebarFlyoutContext";

export const useSidebarFlyout = () => useContext(SidebarFlyoutContext);

/** True inside the flyout, where a `SidebarSubItem` renders as a menu item. */
export const SidebarFlyoutItemsContext = createContext(false);
SidebarFlyoutItemsContext.displayName = "SidebarFlyoutItemsContext";

export const useInSidebarFlyout = () => useContext(SidebarFlyoutItemsContext);
