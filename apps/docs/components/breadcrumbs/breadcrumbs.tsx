"use client";

import { Breadcrumbs as UiidBreadcrumbs } from "@uiid/design-system";
import Link from "next/link";
import { usePathname } from "next/navigation";

import type { BreadcrumbsProps } from "./breadcrumbs.types";
import { breadcrumbItems } from "./breadcrumbs.utils";

/** The trail for the current route. A page outside the nav renders none. */
export const Breadcrumbs = ({ panels, ...props }: BreadcrumbsProps) => {
  const items = breadcrumbItems(panels, usePathname() ?? "");
  if (items.length === 0) return null;

  return (
    <UiidBreadcrumbs
      aria-label="Breadcrumbs"
      items={items}
      linkAs={Link}
      {...props}
    />
  );
};
Breadcrumbs.displayName = "Breadcrumbs";
