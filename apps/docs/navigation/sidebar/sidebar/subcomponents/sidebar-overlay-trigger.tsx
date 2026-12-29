"use client";

import { Button } from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";
import { MenuIcon } from "@uiid/icons";

import { useSidebar } from "../../provider/useSidebar";
import { SIDEBAR_OVERLAY_TRIGGER_LABEL } from "../sidebar.constants";
import type { SidebarOverlayTriggerProps } from "../sidebar.types";

import styles from "../sidebar.module.css";

/**
 * Opens the sidebar over the page in a narrow window, where it is otherwise out of sight. It goes in the page's
 * header, and CSS hides it in a wide window, where the sidebar has its own toggle.
 */
export const SidebarOverlayTrigger = ({
  label = SIDEBAR_OVERLAY_TRIGGER_LABEL,
  className,
  onClick,
}: SidebarOverlayTriggerProps) => {
  const { overlayOpen, setOverlayOpen } = useSidebar();

  return (
    <Button
      data-slot="sidebar-overlay-trigger"
      shape="square"
      size="small"
      variant="ghost"
      aria-label={label}
      aria-expanded={overlayOpen}
      className={cx(styles["sidebar-overlay-trigger"], className)}
      onClick={(event) => {
        onClick?.(event);
        setOverlayOpen(true);
      }}
    >
      <MenuIcon aria-hidden />
    </Button>
  );
};
SidebarOverlayTrigger.displayName = "SidebarOverlayTrigger";
