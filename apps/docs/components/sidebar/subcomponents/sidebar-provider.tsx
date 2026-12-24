"use client";

import { WORKSPACE_PANEL_ID } from "@/nav";
import { SidebarProvider as BaseSidebarProvider } from "@/navigation/sidebar";

import { useActiveNav, useOpenGroups } from "../sidebar.hooks";
import type { SidebarProviderProps } from "../sidebar.types";

import styles from "../sidebar.module.css";

/**
 * The sidebar's state, around the sidebar and the page, which both read its
 * width variables. What the active page needs open is open on the first
 * server render too.
 */
export const SidebarProvider = ({ panels, children }: SidebarProviderProps) => {
  const active = useActiveNav(panels);
  const activeGroupId =
    active?.panel.id === WORKSPACE_PANEL_ID ? active.group?.id : undefined;
  const { openGroups, onOpenGroupsChange } = useOpenGroups(activeGroupId);

  return (
    <BaseSidebarProvider
      openGroups={openGroups}
      onOpenGroupsChange={onOpenGroupsChange}
      className={styles["sidebar-provider"]}
    >
      {children}
    </BaseSidebarProvider>
  );
};
SidebarProvider.displayName = "SidebarProvider";
