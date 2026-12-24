"use client";

import { Group } from "@uiid/design-system";
import { HexagonIcon } from "@uiid/icons";
import Link from "next/link";

import {
  SidebarBrand,
  SidebarHeader as BaseSidebarHeader,
  SidebarToggle,
  useSidebar,
} from "@/navigation/sidebar";

import type { SidebarHeaderProps } from "../sidebar.types";

/*
 * The toggle keeps its place in the tree in both states, so it keeps focus
 * when it collapses or expands the sidebar. In the rail it's centred, where
 * the rows' icons are.
 */
export const SidebarHeader = ({ title, children }: SidebarHeaderProps) => {
  const { rail } = useSidebar();

  return (
    <BaseSidebarHeader>
      <Group ax={rail ? "center" : "space-between"} ay="center" pt={1}>
        <SidebarBrand label={`${title}, home`} render={<Link href="/" />}>
          <HexagonIcon aria-hidden />
          {title}
        </SidebarBrand>
        <SidebarToggle />
      </Group>
      {children}
    </BaseSidebarHeader>
  );
};
SidebarHeader.displayName = "SidebarHeader";
