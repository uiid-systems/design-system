"use client";

import { cx } from "@uiid/design-system/utils";
import { useCallback, useMemo, type ReactNode } from "react";

import { SidebarPanelsContext } from "../sidebar/sidebar-panel-context";
import { useSidebarPanelsState } from "../sidebar/use-sidebar-panels-state";
import { showsRail } from "./pagePanels";
import { PagePanelsContext } from "./PagePanelsContext";
import {
  SidebarContext,
  type SidebarContextValue,
  type SidebarGroupMode,
} from "./SidebarContext";
import { useControllableState } from "./useControllableState";
import { usePagePanelsState } from "./usePagePanelsState";
import { useSidebarOverlay } from "./useSidebarOverlay";
import { useSidebarShortcuts, type SidebarHotkey } from "./useSidebarShortcuts";

import styles from "./sidebar-provider.module.css";

export type SidebarProviderProps = {
  children: ReactNode;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  openGroups?: string[];
  defaultOpenGroups?: string[];
  onOpenGroupsChange?: (ids: string[]) => void;
  groupMode?: SidebarGroupMode;
  /** The open panel's id, or null for the main nav. Panels take any id. */
  panel?: string | null;
  defaultPanel?: string | null;
  onPanelChange?: (panel: string | null) => void;
  /** Hotkeys that toggle collapsed. `true` uses the defaults, `false` turns them off. */
  shortcuts?: boolean | SidebarHotkey[];
  className?: string;
};

const EMPTY_GROUPS: string[] = [];

const sameIds = (a: string[], b: string[]) =>
  a.length === b.length && a.every((id, index) => id === b[index]);

export const SidebarProvider = ({
  children,
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
  openGroups: openGroupsProp,
  defaultOpenGroups = EMPTY_GROUPS,
  onOpenGroupsChange,
  groupMode = "multiple",
  panel: panelProp,
  defaultPanel = null,
  onPanelChange,
  shortcuts = true,
  className,
}: SidebarProviderProps) => {
  const [collapsed, setCollapsedState] = useControllableState({
    value: collapsedProp,
    defaultValue: defaultCollapsed,
    onChange: onCollapsedChange,
  });
  const [openGroups, setOpenGroups] = useControllableState({
    value: openGroupsProp,
    defaultValue: defaultOpenGroups,
    onChange: onOpenGroupsChange,
    isEqual: sameIds,
  });
  const [panel, setPanelState] = useControllableState({
    value: panelProp,
    defaultValue: defaultPanel,
    onChange: onPanelChange,
  });

  const setCollapsed = useCallback(
    (next: boolean) => setCollapsedState(next),
    [setCollapsedState],
  );
  const toggleCollapsed = useCallback(
    () => setCollapsedState((previous) => !previous),
    [setCollapsedState],
  );
  const setGroupOpen = useCallback(
    (id: string, open: boolean) =>
      setOpenGroups((previous) => {
        if (!open) return previous.filter((openId) => openId !== id);
        if (groupMode === "single") return [id];
        return previous.includes(id) ? previous : [...previous, id];
      }),
    [groupMode, setOpenGroups],
  );
  const setPanel = useCallback(
    (next: string | null) => setPanelState(next),
    [setPanelState],
  );
  const panels = useSidebarPanelsState();
  const pagePanels = usePagePanelsState(setPanelState);
  const { overlay, overlayOpen, setOverlayOpen } = useSidebarOverlay();
  // Over the page the sidebar is open or gone, so `collapsed` waits for a wide window.
  const railCollapsed = collapsed && !overlay;
  const rail = showsRail(railCollapsed, panel);
  const toggleOverlayOpen = useCallback(
    () => setOverlayOpen((previous) => !previous),
    [setOverlayOpen],
  );

  // A panel holds the sidebar at the rail, so there's nothing for the shortcuts to toggle. Over the page they open and close it.
  useSidebarShortcuts(
    panel === null || overlay ? shortcuts : false,
    overlay ? toggleOverlayOpen : toggleCollapsed,
  );

  const value = useMemo<SidebarContextValue>(
    () => ({
      collapsed,
      rail,
      setCollapsed,
      toggleCollapsed,
      openGroups,
      setGroupOpen,
      groupMode,
      panel,
      setPanel,
      overlay,
      overlayOpen,
      setOverlayOpen,
    }),
    [
      collapsed,
      rail,
      setCollapsed,
      toggleCollapsed,
      openGroups,
      setGroupOpen,
      groupMode,
      panel,
      setPanel,
      overlay,
      overlayOpen,
      setOverlayOpen,
    ],
  );

  return (
    <SidebarContext.Provider value={value}>
      <div
        data-slot="sidebar-provider"
        data-collapsed={railCollapsed ? "" : undefined}
        data-overlay-open={overlayOpen ? "" : undefined}
        data-panel-open={panel === null ? undefined : ""}
        data-group-mode={groupMode}
        className={cx(styles.root, className)}
      >
        <SidebarPanelsContext.Provider value={panels}>
          <PagePanelsContext.Provider value={pagePanels}>
            {children}
          </PagePanelsContext.Provider>
        </SidebarPanelsContext.Provider>
      </div>
    </SidebarContext.Provider>
  );
};
SidebarProvider.displayName = "SidebarProvider";
