"use client";

import { Button } from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";

import type { SidebarBrandProps } from "../sidebar.types";
import { SidebarRailHidden } from "./sidebar-rail-hidden";

import styles from "../sidebar.module.css";

/** The app's logo, linking home. A ghost button like `SidebarToggle`, shown only in the full sidebar. */
export const SidebarBrand = ({
  render,
  label,
  children,
  className,
}: SidebarBrandProps) => (
  <SidebarRailHidden>
    <Button
      data-slot="sidebar-brand"
      variant="ghost"
      size="small"
      render={render}
      aria-label={label}
      className={cx(styles["sidebar-brand"], className)}
    >
      {children}
    </Button>
  </SidebarRailHidden>
);
SidebarBrand.displayName = "SidebarBrand";
