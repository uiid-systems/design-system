import { Stack } from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";

import type { SidebarInsetProps } from "../sidebar.types";

import styles from "../sidebar.module.css";

/** The page beside the sidebar, which follows its edge. It goes right after `Sidebar`; put the page's scroller in it. */
export const SidebarInset = ({ className, ...props }: SidebarInsetProps) => (
  <Stack
    data-slot="sidebar-inset"
    className={cx(styles["sidebar-inset"], className)}
    {...props}
  />
);
SidebarInset.displayName = "SidebarInset";
