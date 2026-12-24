"use client";

import { cx } from "@uiid/design-system/utils";
import type { ReactNode } from "react";

import { useSidebar } from "../../provider/useSidebar";
import { railHidden } from "../sidebar-rail-context";

import styles from "../sidebar.module.css";

export type SidebarRailHiddenProps = {
  children: ReactNode;
  className?: string;
};

/** App content shown only in the full sidebar. It stays mounted in the rail, hidden, so it can fade. */
export const SidebarRailHidden = ({
  children,
  className,
}: SidebarRailHiddenProps) => {
  const { rail } = useSidebar();

  return (
    <span
      data-slot="sidebar-rail-hidden"
      {...railHidden(rail)}
      inert={rail}
      className={cx(
        styles["sidebar-rail-hidden"],
        styles["sidebar-rail-fade"],
        className,
      )}
    >
      {children}
    </span>
  );
};
SidebarRailHidden.displayName = "SidebarRailHidden";
