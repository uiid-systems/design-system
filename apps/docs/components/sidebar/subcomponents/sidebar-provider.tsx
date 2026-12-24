"use client";

import { WORKSPACE_PANEL_ID } from "@/nav";
import type { SidebarHotkey } from "@/navigation/sidebar";
import { SidebarProvider as BaseSidebarProvider } from "@/navigation/sidebar";

import { useActiveNav, useOpenGroups } from "../sidebar.hooks";
import type { SidebarProviderProps } from "../sidebar.types";

import styles from "../sidebar.module.css";

/**
 * The keys that collapse and expand the sidebar. The shell's `[` and `]` are
 * left out: a single-character shortcut needs a way to turn it off, and the
 * docs have no settings to put one in.
 */
const SIDEBAR_SHORTCUTS: SidebarHotkey[] = ["Meta+B", "Control+B"];

/**
 * The sidebar's state, around the sidebar and the page, which both read its
 * width variables. What the active page needs open is open on the first
 * server render too.
 */
export const SidebarProvider = ({ panels, children }: SidebarProviderProps) => {
  const active = useActiveNav(panels);
  const activeGroupId =
    active?.panel.id === WORKSPACE_PANEL_ID ? active.group?.id : undefined;
  // Every group starts open, so the whole component list shows without a click.
  const groupIds = panels
    .flatMap((panel) => panel.children)
    .flatMap((node) => (node.type === "group" ? [node.id] : []));
  const { openGroups, onOpenGroupsChange } = useOpenGroups(
    activeGroupId,
    groupIds,
  );

  return (
    <BaseSidebarProvider
      openGroups={openGroups}
      onOpenGroupsChange={onOpenGroupsChange}
      shortcuts={SIDEBAR_SHORTCUTS}
      className={styles["sidebar-provider"]}
    >
      {children}
    </BaseSidebarProvider>
  );
};
SidebarProvider.displayName = "SidebarProvider";
