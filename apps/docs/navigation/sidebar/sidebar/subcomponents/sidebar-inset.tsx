"use client";

import { Stack } from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";

import { useSidebar } from "../../provider/useSidebar";
import type { SidebarInsetProps } from "../sidebar.types";

import styles from "../sidebar.module.css";

/**
 * The page beside the sidebar, which follows its edge. It goes right after `Sidebar`; put the page's scroller in it.
 * While the sidebar lies open over it in a narrow window, it is inert, so focus stays in the sidebar.
 */
export const SidebarInset = ({ className, ...props }: SidebarInsetProps) => {
  const { overlayOpen } = useSidebar();

  return (
    <Stack
      data-slot="sidebar-inset"
      inert={overlayOpen}
      className={cx(styles["sidebar-inset"], className)}
      {...props}
    />
  );
};
SidebarInset.displayName = "SidebarInset";
