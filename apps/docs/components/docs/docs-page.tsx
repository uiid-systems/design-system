import { Stack } from "@uiid/design-system";

import { MainContent, MainRoot } from "@/components/main";

import { OnThisPage, type TocSection } from "./on-this-page";
import { Pager } from "./pager";

/** The widest a docs page's text column gets, in px. */
const DOCS_PAGE_MAX_WIDTH = 780;

/**
 * A docs page in the shell, with the shell's optional parts around it: the
 * table of contents in the details panel, and the pager in the sticky footer.
 * The three are siblings, in this order, with no wrapper: the shell lays them
 * out as the direct children of its page area.
 *
 * It passes no `title`: a docs page's `<h1>` is the first heading of the
 * markdown it renders.
 */
type DocsPageProps = React.PropsWithChildren<{
  /** The page's sections, for the table of contents. A page with none gets no details panel. */
  sections?: TocSection[];
}>;

export const DocsPage = ({ sections, children }: DocsPageProps) => {
  return (
    <>
      <OnThisPage sections={sections} />
      <MainRoot>
        <MainContent maxw={DOCS_PAGE_MAX_WIDTH}>
          <Stack data-slot="docs-page" gap={8} w="full">
            {children}
          </Stack>
        </MainContent>
      </MainRoot>
      <Pager />
    </>
  );
};
DocsPage.displayName = "DocsPage";
