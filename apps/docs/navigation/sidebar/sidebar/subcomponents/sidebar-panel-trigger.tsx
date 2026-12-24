"use client";

import { useCallback } from "react";

import { useSidebar } from "../../provider/useSidebar";
import { useSidebarPanels } from "../sidebar-panel-context";
import { SidebarRailContext } from "../sidebar-rail-context";
import type {
  SidebarBadgeProps,
  SidebarPanelTriggerProps,
} from "../sidebar.types";
import { SidebarRow } from "./sidebar-row";

/** A row that opens a panel, and closes it again while it's open. Usually in `SidebarFooter`. */
export const SidebarPanelTrigger = ({
  value,
  label,
  icon,
  indicator,
  active = false,
  className,
}: SidebarPanelTriggerProps) => {
  const { rail, panel, setPanel } = useSidebar();
  const panels = useSidebarPanels();
  const open = panel === value;
  const badge: SidebarBadgeProps | undefined = indicator
    ? { indicator: true, description: indicator.description }
    : undefined;
  const register = useCallback(
    (element: HTMLButtonElement | null) => {
      panels?.registerTrigger(value, element);
    },
    [panels, value],
  );

  return (
    // The trigger follows the rail itself, wherever it renders.
    <SidebarRailContext.Provider value={rail}>
      <SidebarRow
        slot="sidebar-panel-trigger"
        id={value}
        label={label}
        icon={icon}
        active={open || active}
        badge={badge}
        className={className}
        root={<div />}
        render={
          <button
            ref={register}
            type="button"
            aria-expanded={open}
            aria-controls={open ? panels?.panelId(value) : undefined}
            onClick={() => setPanel(open ? null : value)}
          />
        }
      />
    </SidebarRailContext.Provider>
  );
};
SidebarPanelTrigger.displayName = "SidebarPanelTrigger";
