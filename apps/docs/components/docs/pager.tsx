"use client";

import { Button } from "@uiid/design-system";
import { ArrowLeftIcon } from "@uiid/icons/arrow-left";
import { ArrowRightIcon } from "@uiid/icons/arrow-right";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { HeaderGroup } from "@/components/header";
import { APP_PANELS } from "@/nav";

import { HeaderSeparator } from "./header-separator";
import { pagerLinks, type PagerLink } from "./pager.utils";

type PagerButtonProps = React.PropsWithChildren<{
  link: PagerLink | undefined;
  /** "Previous" or "Next". With the page's name it is the button's tooltip and its name. */
  direction: string;
}>;

/** A link to the page, or a disabled button at the first and last page, so the two keep their places. */
const PagerButton = ({ link, direction, children }: PagerButtonProps) => {
  if (!link) {
    return (
      <Button
        disabled
        tooltip={`No ${direction.toLowerCase()} page`}
        variant="ghost"
        shape="square"
        size="xsmall"
      >
        {children}
      </Button>
    );
  }

  return (
    <Button
      nativeButton={false}
      render={<Link href={link.href} />}
      tooltip={`${direction}: ${link.label}`}
      variant="ghost"
      shape="square"
      size="xsmall"
    >
      {children}
    </Button>
  );
};
PagerButton.displayName = "PagerButton";

/**
 * Previous/next component links in nav order, passed to `Header` for its
 * trailing end, with a line after them. A page outside the groups, such as
 * Home, renders neither.
 */
export const Pager = () => {
  const links = pagerLinks(APP_PANELS, usePathname() ?? "");
  if (!links) return null;

  return (
    <>
      <HeaderGroup
        data-slot="pager"
        render={<nav />}
        aria-label="Previous and next pages"
        gap={0}
      >
        <PagerButton link={links.prev} direction="Previous">
          <ArrowLeftIcon />
        </PagerButton>
        <PagerButton link={links.next} direction="Next">
          <ArrowRightIcon />
        </PagerButton>
      </HeaderGroup>
      <HeaderSeparator />
    </>
  );
};
Pager.displayName = "Pager";
