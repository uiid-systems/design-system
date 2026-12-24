import { Stack, Text } from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";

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

/** The list itself, under its label. Not a heading and not a landmark: what holds it carries the name. */
const TocList = ({
  sections,
  className,
}: Required<OnThisPageProps> & { className?: string }) => (
  <Stack data-slot="on-this-page" gap={2} className={className}>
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
);
TocList.displayName = "TocList";

/**
 * The page's table of contents, beside the page in its scroll track. The
 * sections come in as a prop, so the list is in the page's HTML and nothing
 * waits for the browser. A page with no sections renders nothing.
 *
 * The aside hides on a narrow window, where `OnThisPageDetails` shows the list.
 */
export const OnThisPage = ({ sections = [] }: OnThisPageProps) => {
  if (sections.length === 0) return null;

  return (
    <MainAside aria-label="On this page">
      <TocList sections={sections} />
    </MainAside>
  );
};
OnThisPage.displayName = "OnThisPage";

/**
 * The shell's details panel for a docs page. On a narrow window, where the
 * aside beside the page is hidden, it holds the table of contents, and the
 * header's toggle opens it. On a wide one it is empty.
 *
 * @todo Nothing fills the panel on a wide window yet. Fill it or stop rendering it there.
 */
export const OnThisPageDetails = ({ sections = [] }: OnThisPageProps) => {
  if (sections.length === 0) return null;

  return (
    <PageDetails aria-label="Page details">
      <TocList sections={sections} className={cx(styles["toc-narrow"])} />
    </PageDetails>
  );
};
OnThisPageDetails.displayName = "OnThisPageDetails";
