"use client";

import { Text } from "@uiid/design-system";

import { closePageDetailsOverPage } from "@/components/page-details";

type TocLinkProps = { id: string; label: string };

/**
 * A link to a section of the page, in the table of contents. On a narrow
 * page the details panel it sits in covers the page, so following it closes
 * the panel and the section shows.
 */
export const TocLink = ({ id, label }: TocLinkProps) => (
  <Text
    data-slot="toc-link"
    render={<a href={`#${id}`} onClick={closePageDetailsOverPage} />}
    size={0}
    emphasis="muted"
  >
    {label}
  </Text>
);
TocLink.displayName = "TocLink";
