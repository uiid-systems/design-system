import { Stack, Text } from "@uiid/design-system";

import { MainAside } from "@/components/main";
import { PageDetails } from "@/components/page-details";

import { TocLink } from "./toc-link";

import styles from "./on-this-page.module.css";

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

/** The list itself, under its label. Both places the table of contents shows render it. */
const TocList = ({ sections }: Required<OnThisPageProps>) => (
  <Stack data-slot="on-this-page" gap={2}>
    {/* Not a heading: in the details panel it comes before the page in the markup, and so before the page's h1. */}
    <Text weight="bold" size={0}>
      On this page
    </Text>
    {/* Plain lists of links, with no headings, for the same reason. */}
    <Stack render={<ul />} gap={1} className={styles["toc-list"]}>
      {sections.map((section) => (
        <Stack render={<li />} gap={1} key={section.id}>
          <TocLink id={section.id} label={section.label} />
          {section.children.length > 0 && (
            <Stack render={<ul />} gap={1} className={styles["toc-list"]}>
              {section.children.map((child) => (
                <li key={child.id}>
                  <TocLink id={child.id} label={child.label} />
                </li>
              ))}
            </Stack>
          )}
        </Stack>
      ))}
    </Stack>
  </Stack>
);
TocList.displayName = "TocList";

/**
 * The page's table of contents, in the shell's details panel, which the
 * header's toggle opens and closes. The sections come in as a prop, so the
 * panel is in the page's HTML, already open, and nothing waits for the
 * browser. A page with no sections renders no panel, and the shell hides the
 * toggle.
 */
export const OnThisPage = ({ sections = [] }: OnThisPageProps) => {
  if (sections.length === 0) return null;

  return (
    // The panel is the landmark, so the list inside it is not a second one with the same name.
    <PageDetails aria-label="On this page">
      <TocList sections={sections} />
    </PageDetails>
  );
};
OnThisPage.displayName = "OnThisPage";

/**
 * The same table of contents, beside the page in its scroll track.
 *
 * @todo The list shows here and in the details panel while the two places are
 * being compared. Keep one and remove the other.
 */
export const OnThisPageAside = ({ sections = [] }: OnThisPageProps) => {
  if (sections.length === 0) return null;

  return (
    <MainAside aria-label="On this page, beside the page">
      <TocList sections={sections} />
    </MainAside>
  );
};
OnThisPageAside.displayName = "OnThisPageAside";
