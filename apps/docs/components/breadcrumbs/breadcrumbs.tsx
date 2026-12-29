"use client";

import { Breadcrumbs as UiidBreadcrumbs } from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

import type { BreadcrumbsProps } from "./breadcrumbs.types";
import { breadcrumbItems } from "./breadcrumbs.utils";

import styles from "./breadcrumbs.module.css";

/** The trail for the current route, on one line. A page outside the nav renders none. */
export const Breadcrumbs = ({
  panels,
  className,
  ...props
}: BreadcrumbsProps) => {
  const items = breadcrumbItems(panels, usePathname() ?? "");
  if (items.length === 0) return null;

  return (
    <UiidBreadcrumbs
      aria-label="Breadcrumbs"
      items={items}
      linkAs={Link}
      className={cx(styles.breadcrumbs, className)}
      {...props}
    />
  );
};
Breadcrumbs.displayName = "Breadcrumbs";
