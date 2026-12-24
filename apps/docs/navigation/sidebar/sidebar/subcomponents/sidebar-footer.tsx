"use client";

import { Separator, Stack } from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";

import { useSidebar } from "../../provider/useSidebar";
import { SidebarRailContext } from "../sidebar-rail-context";
import { SIDEBAR_PADDING } from "../sidebar.constants";
import type { SidebarFooterProps } from "../sidebar.types";

import styles from "../sidebar.module.css";

export const SidebarFooter = ({
  className,
  children,
  ...props
}: SidebarFooterProps) => {
  const { rail } = useSidebar();

  return (
    <SidebarRailContext.Provider value={rail}>
      <Stack
        data-slot="sidebar-footer"
        className={cx(styles["sidebar-footer"], className)}
        {...props}
      >
        <Separator />
        <Stack gap={1.5} p={SIDEBAR_PADDING}>
          {children}
        </Stack>
      </Stack>
    </SidebarRailContext.Provider>
  );
};
SidebarFooter.displayName = "SidebarFooter";
