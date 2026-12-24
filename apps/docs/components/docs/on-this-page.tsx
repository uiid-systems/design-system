import { Stack, Text } from "@uiid/design-system";

import { MainAside } from "@/components/main";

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
 * The page's table of contents, beside the page in its scroll track. The
 * sections come in as a prop, so the list is in the page's HTML and nothing
 * waits for the browser. A page with no sections renders nothing.
 */
export const OnThisPage = ({ sections = [] }: OnThisPageProps) => {
  if (sections.length === 0) return null;

  return (
    <MainAside aria-label="On this page">
      <Stack data-slot="on-this-page" gap={2}>
        {/* The aside is the landmark and carries the name, so this is not a heading. */}
        <Text weight="bold" size={0}>
          On this page
        </Text>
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
    </MainAside>
  );
};
OnThisPage.displayName = "OnThisPage";
