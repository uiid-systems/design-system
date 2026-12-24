"use client";

import { Group, Separator, Stack, TooltipProvider } from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";
import { useState } from "react";

import { usePagePanels } from "../provider/PagePanelsContext";
import { useSidebar } from "../provider/useSidebar";
import { SIDEBAR_DEFAULT_LABEL } from "./sidebar.constants";
import type { SidebarProps } from "./sidebar.types";
import { SidebarResizeHandle } from "./subcomponents/sidebar-resize-handle";
import { usePagePanelFocus } from "./use-page-panel-focus";

import styles from "./sidebar.module.css";

type SidebarState = { rail: boolean; panel: string | null };

/** How a panel opening now comes in, which the CSS reads from `data-enter`. It drills in by default. */
const panelEnter = (previous: SidebarState, panel: string | null) => {
  if (panel === null || panel === previous.panel) return undefined;
  if (previous.panel !== null) return "switch";
  return previous.rail ? "rail" : undefined;
};

/**
 * The sidebar's frame, around the app's main navigation landmark, which `aria-label` names. A page's own panels sit
 * beside that landmark, since one can be a region. It must sit inside a `SidebarProvider`.
 */
export const Sidebar = ({
  "aria-label": ariaLabel = SIDEBAR_DEFAULT_LABEL,
  className,
  children,
  ...props
}: SidebarProps) => {
  const { rail, panel } = useSidebar();
  const { setOutlet } = usePagePanels();
  usePagePanelFocus();

  const [previous, setPrevious] = useState<SidebarState>({ rail, panel });
  const [enter, setEnter] = useState<string>();
  if (previous.rail !== rail || previous.panel !== panel) {
    setPrevious({ rail, panel });
    setEnter(panelEnter(previous, panel));
  }

  return (
    <TooltipProvider>
      <Group
        data-slot="sidebar"
        data-collapsed={rail ? "" : undefined}
        data-panel-open={panel === null ? undefined : ""}
        data-enter={enter}
        className={cx(styles.sidebar, className)}
        {...props}
      >
        <Group
          data-slot="sidebar-surface"
          ax="end"
          className={styles["sidebar-surface"]}
        >
          <div
            data-slot="sidebar-surface-content"
            className={styles["sidebar-surface-content"]}
          >
            <Stack
              render={<nav />}
              aria-label={ariaLabel}
              className={styles["sidebar-column"]}
            >
              {children}
            </Stack>
            {/* The page's own panels come in here. `SidebarPagePanel` portals them. */}
            <div ref={setOutlet} data-slot="sidebar-page-panels" />
          </div>
          <Separator orientation="vertical" aria-hidden />
        </Group>
        {/* Last, so Tab reaches it after the rows and the account menu. */}
        {!rail && <SidebarResizeHandle />}
      </Group>
    </TooltipProvider>
  );
};
Sidebar.displayName = "Sidebar";
