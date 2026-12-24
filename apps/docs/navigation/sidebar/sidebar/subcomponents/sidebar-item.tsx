"use client";

import { useInSidebarFlyout } from "../sidebar-flyout-context";
import type { SidebarItemProps, SidebarSubItemProps } from "../sidebar.types";
import { SidebarFlyoutItem } from "./sidebar-flyout-item";
import { SidebarRow } from "./sidebar-row";

export const SidebarItem = (props: SidebarItemProps) => (
  <SidebarRow slot="sidebar-item" {...props} />
);
SidebarItem.displayName = "SidebarItem";

export const SidebarSubItem = (props: SidebarSubItemProps) =>
  useInSidebarFlyout() ? (
    <SidebarFlyoutItem {...props} />
  ) : (
    <SidebarRow slot="sidebar-sub-item" {...props} />
  );
SidebarSubItem.displayName = "SidebarSubItem";
