"use client";

import { Button } from "@uiid/design-system";
import { PanelLeftCloseIcon, PanelLeftOpenIcon } from "@uiid/icons";

import { useSidebar } from "../../provider/useSidebar";
import type { SidebarToggleProps } from "../sidebar.types";

export const SidebarToggle = ({ className, onClick }: SidebarToggleProps) => {
  const { rail, panel, setPanel, setCollapsed, toggleCollapsed } = useSidebar();

  return (
    <Button
      data-slot="sidebar-toggle"
      shape="square"
      size="small"
      variant="ghost"
      tooltip={rail ? "Expand sidebar" : "Collapse sidebar"}
      aria-expanded={!rail}
      className={className}
      onClick={(event) => {
        onClick?.(event);
        // An open panel holds the rail, so expanding means leaving it.
        if (panel === null) return toggleCollapsed();
        setPanel(null);
        setCollapsed(false);
      }}
    >
      {rail ? <PanelLeftOpenIcon /> : <PanelLeftCloseIcon />}
    </Button>
  );
};
SidebarToggle.displayName = "SidebarToggle";
