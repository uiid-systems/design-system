"use client";

import { Button } from "@uiid/design-system";
import { XIcon } from "@uiid/icons";
import { useContext } from "react";

import { useSidebar } from "../../provider/useSidebar";
import { SidebarPanelLabelContext } from "../sidebar-panel-context";
import type { SidebarPanelCloseProps } from "../sidebar.types";

/** Closes the open panel. `SidebarPanel` draws one in its header. */
export const SidebarPanelClose = ({
  label,
  className,
}: SidebarPanelCloseProps) => {
  const { setPanel } = useSidebar();
  const panelLabel = useContext(SidebarPanelLabelContext);
  const name = label ?? (panelLabel ? `Close ${panelLabel}` : "Close");

  return (
    <Button
      data-slot="sidebar-panel-close"
      shape="square"
      size="small"
      variant="ghost"
      tooltip={name}
      className={className}
      onClick={() => setPanel(null)}
    >
      <XIcon />
    </Button>
  );
};
SidebarPanelClose.displayName = "SidebarPanelClose";
