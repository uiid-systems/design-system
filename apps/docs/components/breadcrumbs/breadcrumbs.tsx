"use client";

import { Breadcrumbs as UiidBreadcrumbs } from "@uiid/design-system";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { BASE_PATH } from "@/nav";
import { findActive, toNavHref } from "@/navigation/model";

import type { BreadcrumbsProps } from "./breadcrumbs.types";

/**
 * A first pass at the trail for the current route, read from the nav model:
 * the active page's group, then the page. A group has no page of its own, so
 * its crumb links to the active page.
 */
export const Breadcrumbs = ({ panels, ...props }: BreadcrumbsProps) => {
  const pathname = usePathname() ?? "";
  const active = findActive(panels, pathname, { basePath: BASE_PATH });
  if (!active) return null;

  const href = toNavHref(active.page, { basePath: BASE_PATH });
  const items = [
    ...(active.group
      ? [{ label: active.group.label, value: `${href}#${active.group.id}` }]
      : []),
    { label: active.page.label, value: href },
  ];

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
