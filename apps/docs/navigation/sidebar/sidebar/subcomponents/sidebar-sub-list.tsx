"use client";

import { Group, List, Separator } from "@uiid/design-system";
import type { ReactNode } from "react";

import { railHidden, useSidebarRail } from "../sidebar-rail-context";

import styles from "../sidebar.module.css";

type SidebarSubListProps = {
  children: ReactNode;
};

/*
 * `ml` centres the 1px guide line under the parent's 16px icon: 12px inset + 8px - 0.5px. The list's `pl` is the
 * sub-item's `--sidebar-guide-gap`, which places the current page's darker stretch of the line.
 * The space above and below is padding, not margin: the group's panel opens to its measured
 * `scrollHeight`, which leaves out a last child's bottom margin, so a margin would make the
 * open animation stop short and then jump.
 */
export const SidebarSubList = ({ children }: SidebarSubListProps) => {
  const rail = useSidebarRail();
  return (
    <Group
      pt={0.5}
      pb={1.5}
      ml={4.875}
      {...railHidden(rail)}
      className={styles["sidebar-rail-fade"]}
    >
      <Separator orientation="vertical" aria-hidden />
      <List data-slot="sidebar-sub-list" gap={0.5} pl={2} w="full">
        {children}
      </List>
    </Group>
  );
};
SidebarSubList.displayName = "SidebarSubList";
