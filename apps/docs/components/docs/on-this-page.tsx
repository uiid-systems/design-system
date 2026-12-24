import { Stack, Text } from "@uiid/design-system";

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
      <Stack data-slot="on-this-page" gap={2}>
        {/* Not a heading: the panel comes before the page in the markup, and so before the page's h1. */}
        <Text weight="bold" size={0}>
          On this page
        </Text>
        {/* Plain lists of links, with no headings: these labels would come before the page's h1. */}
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
    </PageDetails>
  );
};
OnThisPage.displayName = "OnThisPage";
