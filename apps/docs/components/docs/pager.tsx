"use client";

import { Box, Button } from "@uiid/design-system";
import { ArrowLeftIcon } from "@uiid/icons/arrow-left";
import { ArrowRightIcon } from "@uiid/icons/arrow-right";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { PageBanner } from "@/components/page-banner";
import { APP_PANELS } from "@/nav";

import { pagerLinks } from "./pager.utils";

/**
 * Previous/next component links in nav order, at the two ends of the shell's
 * page banner, under the header. A page outside the groups, such as Home,
 * renders no banner at all.
 */
export const Pager = () => {
  const links = pagerLinks(APP_PANELS, usePathname() ?? "");
  if (!links) return null;

  const { prev, next } = links;

  return (
    <PageBanner
      render={<nav />}
      aria-label="Previous and next pages"
      ax="space-between"
      ay="center"
      py={1}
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
    </PageBanner>
  );
};
Pager.displayName = "Pager";
