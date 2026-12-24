import { Stack } from "@uiid/design-system";

import { MainContent, MainRoot } from "@/components/main";

import { OnThisPage, type TocSection } from "./on-this-page";
import { Pager } from "./pager";

/** The widest a docs page's column gets, in px, padding included. The pager's links keep to it too. */
const DOCS_PAGE_MAX_WIDTH = 780;

type DocsPageProps = React.PropsWithChildren<{
  /** The page's sections, for the table of contents. A page with none gets no details panel. */
  sections?: TocSection[];
}>;

/**
 * A docs page in the shell, with the shell's optional parts around it: the
 * table of contents in the details panel, and the pager in the sticky footer.
 * The three are siblings, in this order, with no wrapper: the shell lays them
 * out as the direct children of its page area.
 *
 * It passes no `title`: a docs page's `<h1>` is the first heading of the
 * markdown it renders.
 */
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
      <Pager maxw={DOCS_PAGE_MAX_WIDTH} />
    </>
  );
};
DocsPage.displayName = "DocsPage";
