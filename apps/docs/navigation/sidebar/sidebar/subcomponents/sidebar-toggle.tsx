"use client";

import { Button } from "@uiid/design-system";
import { PanelLeftCloseIcon, PanelLeftOpenIcon } from "@uiid/icons";

import { useSidebar } from "../../provider/useSidebar";
import type { SidebarToggleProps } from "../sidebar.types";

export const SidebarToggle = ({ className, onClick }: SidebarToggleProps) => {
  const {
    rail,
    panel,
    setPanel,
    setCollapsed,
    toggleCollapsed,
    overlay,
    setOverlayOpen,
  } = useSidebar();
  // Over the page the sidebar has no rail to collapse to, so this closes it.
  const expands = rail && !overlay;
  const tooltip = overlay
    ? "Close sidebar"
    : rail
      ? "Expand sidebar"
      : "Collapse sidebar";

  return (
    <Button
      data-slot="sidebar-toggle"
      shape="square"
      size="small"
      variant="ghost"
      tooltip={tooltip}
      aria-expanded={!expands}
      className={className}
      onClick={(event) => {
        onClick?.(event);
        if (overlay) return setOverlayOpen(false);
        // An open panel holds the rail, so expanding means leaving it.
        if (panel === null) return toggleCollapsed();
        setPanel(null);
        setCollapsed(false);
      }}
    >
      {expands ? <PanelLeftOpenIcon /> : <PanelLeftCloseIcon />}
    </Button>
  );
};
SidebarToggle.displayName = "SidebarToggle";
