"use client";

import { Box, Card, Group } from "@uiid/design-system";
import { ArrowLeftIcon } from "@uiid/icons/arrow-left";
import { ArrowRightIcon } from "@uiid/icons/arrow-right";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { APP_PANELS, BASE_PATH, type AppResolvedNode } from "@/nav";
import { findActive, toNavHref } from "@/navigation/model";

type PageNode = Extract<AppResolvedNode, { type: "page" }>;

/**
 * The pages the pager steps through: every page in a group, in nav order.
 * Top-level pages such as Home and Changelog are not component docs, so they
 * get no pager and are not anyone's previous or next page.
 */
const PAGES: PageNode[] = APP_PANELS.flatMap((panel) => panel.children).flatMap(
  (node) =>
    node.type === "group"
      ? node.children.filter((child) => child.type === "page")
      : [],
);

const hrefOf = (page: PageNode) => toNavHref(page, { basePath: BASE_PATH });

/** Previous/next component links in nav order, shown on doc pages. */
export const Pager = () => {
  const pathname = usePathname() ?? "";
  // Matched the way the sidebar matches, so the two agree on the current page.
  const current = findActive(APP_PANELS, pathname, { basePath: BASE_PATH });
  const index = current
    ? PAGES.findIndex((page) => page.id === current.page.id)
    : -1;
  if (index === -1) return null;

  const prev = PAGES[index - 1];
  const next = PAGES[index + 1];

  return (
    <Group
      data-slot="pager"
      render={<nav />}
      aria-label="Previous and next pages"
      gap={4}
      evenly
      w="full"
      pt={8}
      bt={1}
    >
      {prev ? (
        <Card
          render={<Link href={hrefOf(prev)} />}
          title={
            <Group render={<span />} gap={2} ay="center">
              <ArrowLeftIcon size={16} />
              {prev.label}
            </Group>
          }
        />
      ) : (
        <Box aria-hidden />
      )}
      {next ? (
        <Card
          render={<Link href={hrefOf(next)} />}
          title={
            <Group render={<span />} gap={2} ax="end" ay="center" w="full">
              {next.label}
              <ArrowRightIcon size={16} />
            </Group>
          }
        />
      ) : (
        <Box aria-hidden />
      )}
    </Group>
  );
};
Pager.displayName = "Pager";
