"use client";

import { Menu } from "@base-ui/react/menu";
import { Stack } from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";
import { useMemo, useState } from "react";

import { useSidebar } from "../../provider/useSidebar";
import {
  SidebarFlyoutContext,
  type SidebarFlyoutPayload,
} from "../sidebar-flyout-context";
import { enterFlyout } from "../sidebar-flyout.utils";
import { SidebarRailContext } from "../sidebar-rail-context";
import { SIDEBAR_PADDING } from "../sidebar.constants";
import type { SidebarContentProps } from "../sidebar.types";
import { useSidebarArrowKeys } from "../use-sidebar-arrow-keys";
import { SidebarFlyout } from "./sidebar-flyout";

import styles from "../sidebar.module.css";

export const SidebarContent = ({
  className,
  ...props
}: SidebarContentProps) => {
  const { rail } = useSidebar();
  const [handle] = useState(() => Menu.createHandle<SidebarFlyoutPayload>());
  const flyout = useMemo(() => ({ handle }), [handle]);
  const arrowKeys = useSidebarArrowKeys({
    onEnterGroup: rail ? (header) => enterFlyout(handle, header) : undefined,
  });

  return (
    <SidebarRailContext.Provider value={rail}>
      <SidebarFlyoutContext.Provider value={flyout}>
        <Stack
          data-slot="sidebar-content"
          gap={4}
          p={SIDEBAR_PADDING}
          className={cx(styles["sidebar-content"], className)}
          {...arrowKeys}
          {...props}
        />
        <SidebarFlyout handle={handle} rail={rail} />
      </SidebarFlyoutContext.Provider>
    </SidebarRailContext.Provider>
  );
};
SidebarContent.displayName = "SidebarContent";
