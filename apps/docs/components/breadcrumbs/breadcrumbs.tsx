"use client";

import { Breadcrumbs as UiidBreadcrumbs } from "@uiid/design-system";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { BASE_PATH } from "@/nav";
import { findActive, toNavHref } from "@/navigation/model";

import type { BreadcrumbsProps } from "./breadcrumbs.types";

const HOME_ROUTE = "/";

/**
 * The trail for the current route, read from the nav model: the home page,
 * then the active page. A group has no page of its own in the docs, so it gets
 * no crumb: every crumb but the last is a link, and it would have nowhere to
 * go.
 */
export const Breadcrumbs = ({ panels, ...props }: BreadcrumbsProps) => {
  const pathname = usePathname() ?? "";
  const active = findActive(panels, pathname, { basePath: BASE_PATH });
  if (!active) return null;

  const home = findActive(panels, BASE_PATH + HOME_ROUTE, {
    basePath: BASE_PATH,
  })?.page;
  const items = [home, active.page]
    .filter((page) => page !== undefined)
    .filter((page, index, pages) => pages.indexOf(page) === index)
    .map((page) => ({
      label: page.label,
      value: toNavHref(page, { basePath: BASE_PATH }),
    }));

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
