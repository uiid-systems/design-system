import { Separator, Stack } from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";

import { SIDEBAR_PADDING } from "../sidebar.constants";
import type { SidebarHeaderProps } from "../sidebar.types";

import styles from "../sidebar.module.css";

export const SidebarHeader = ({
  className,
  children,
  ...props
}: SidebarHeaderProps) => (
  <Stack
    data-slot="sidebar-header"
    className={cx(styles["sidebar-header"], className)}
    {...props}
  >
    <Stack gap={2} p={SIDEBAR_PADDING}>
      {children}
    </Stack>
    <Separator />
  </Stack>
);
SidebarHeader.displayName = "SidebarHeader";
