import { Stack } from "@uiid/design-system";

import { MainContent, MainRoot } from "@/components/main";
import { PAGE_SPACING } from "@/constants";

import { OnThisPage } from "./on-this-page";
import { Pager } from "./pager";

import styles from "./docs-page.module.css";

/** The widest a docs page's text column gets, in px. */
const DOCS_PAGE_MAX_WIDTH = 780;
/** The table of contents beside it, in px. */
const DOCS_ASIDE_WIDTH = 240;

/**
 * A docs page in the shell: the page's content with the pager under it, and
 * the table of contents beside it. It composes the shell's `Main` parts rather
 * than `Main` itself, because the contents list scrolls with the page, in the
 * same track.
 *
 * It passes no `title`: a docs page's `<h1>` is the first heading of the
 * markdown it renders.
 */
export const DocsPage = ({ children }: React.PropsWithChildren) => {
  return (
    <MainRoot>
      <MainContent maxw={DOCS_PAGE_MAX_WIDTH}>
        <Stack data-slot="docs-page" gap={8} w="full">
          {children}
          <Pager />
        </Stack>
      </MainContent>
      <Stack
        data-slot="docs-aside"
        render={<aside />}
        aria-label="On this page"
        className={styles["docs-aside"]}
        maxw={DOCS_ASIDE_WIDTH}
        p={PAGE_SPACING}
        w="full"
        maxh="full"
      >
        <OnThisPage />
      </Stack>
    </MainRoot>
  );
};
DocsPage.displayName = "DocsPage";
