import { List, Stack, Text } from "@uiid/design-system";
import type { ListItemOrGroup } from "@uiid/design-system";

import { PageDetails } from "@/components/page-details";

import { TocLink } from "./toc-link";

/** A section of a page, and the anchored parts inside it. */
export type TocSection = {
  id: string;
  label: string;
  children: { id: string; label: string }[];
};

type OnThisPageProps = {
  /** The page's sections, worked out on the server. With none, nothing renders. */
  sections?: TocSection[];
};

/**
 * The page's table of contents, in the shell's details panel, which the
 * header's toggle opens and closes. The sections come in as a prop, so the
 * panel is in the page's HTML, already open, and nothing waits for the
 * browser. A page with no sections renders no panel, and the shell hides the
 * toggle.
 */
export const OnThisPage = ({ sections = [] }: OnThisPageProps) => {
  if (sections.length === 0) return null;

  const items: ListItemOrGroup[] = sections.map((section) =>
    section.children.length > 0
      ? {
          category: section.label,
          items: section.children.map((child) => ({
            label: <TocLink id={child.id} label={child.label} />,
          })),
        }
      : { label: <TocLink id={section.id} label={section.label} /> },
  );

  return (
    // The panel is the landmark, so the list inside it is not a second one with the same name.
    <PageDetails aria-label="On this page">
      <Stack data-slot="on-this-page" gap={2}>
        {/* Not a heading: the panel comes before the page in the markup, and so before the page's h1. */}
        <Text weight="bold" size={0}>
          On this page
        </Text>
        <List items={items} gap={1} />
      </Stack>
    </PageDetails>
  );
};
OnThisPage.displayName = "OnThisPage";
