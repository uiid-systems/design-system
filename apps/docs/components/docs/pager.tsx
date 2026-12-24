"use client";

import { Box, Button, Group } from "@uiid/design-system";
import { ArrowLeftIcon } from "@uiid/icons/arrow-left";
import { ArrowRightIcon } from "@uiid/icons/arrow-right";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { PageFooter } from "@/components/page-footer";
import { PAGE_SPACING } from "@/constants";
import { APP_PANELS } from "@/nav";

import { pagerLinks } from "./pager.utils";

type PagerProps = {
  /** The width of the page's column, padding included, so the links sit at its edges. */
  maxw?: number;
};

/**
 * Previous/next component links in nav order, in the shell's sticky footer.
 * A page outside the groups, such as Home, renders no footer at all.
 *
 * The footer's bar spans the page area. The links sit in a row inside it that
 * is as wide as the page's column and padded like it, so they line up with the
 * text above.
 */
export const Pager = ({ maxw }: PagerProps) => {
  const links = pagerLinks(APP_PANELS, usePathname() ?? "");
  if (!links) return null;

  const { prev, next } = links;

  return (
    <PageFooter
      render={<nav />}
      aria-label="Previous and next pages"
      ax="start"
      px={0}
      py={2}
    >
      <Group
        data-slot="pager-links"
        ax="space-between"
        ay="center"
        w="full"
        maxw={maxw}
        px={PAGE_SPACING}
      >
        {prev ? (
          <Button
            nativeButton={false}
            render={<Link href={prev.href} />}
            variant="ghost"
            size="small"
          >
            <ArrowLeftIcon />
            {prev.label}
          </Button>
        ) : (
          <Box aria-hidden />
        )}
        {next ? (
          <Button
            nativeButton={false}
            render={<Link href={next.href} />}
            variant="ghost"
            size="small"
          >
            {next.label}
            <ArrowRightIcon />
          </Button>
        ) : (
          <Box aria-hidden />
        )}
      </Group>
    </PageFooter>
  );
};
Pager.displayName = "Pager";
