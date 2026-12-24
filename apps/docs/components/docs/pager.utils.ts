import {
  BASE_PATH,
  type AppResolvedNav,
  type AppResolvedNode,
} from "../../nav";
import { findActive, toNavHref } from "../../navigation/model";

// Relative imports, not `@/`, so `nav.test.ts` can run this without the app's alias.

type PageNode = Extract<AppResolvedNode, { type: "page" }>;

export type PagerLink = { label: string; href: string };

/**
 * The pages the pager steps through: every page in a group, in nav order.
 * Top-level pages such as Home and Changelog are not component docs, so they
 * get no pager and are not anyone's previous or next page.
 */
export const pagerPages = (panels: AppResolvedNav): PageNode[] =>
  panels
    .flatMap((panel) => panel.children)
    .flatMap((node) =>
      node.type === "group"
        ? node.children.filter((child) => child.type === "page")
        : [],
    );

const toLink = (page: PageNode | undefined): PagerLink | undefined =>
  page && {
    label: page.label,
    href: toNavHref(page, { basePath: BASE_PATH }),
  };

/**
 * The pages before and after the one at `pathname`, or `undefined` when that
 * page has no pager. The current page is matched the way the sidebar matches
 * it, so the two agree.
 */
export function pagerLinks(panels: AppResolvedNav, pathname: string) {
  const pages = pagerPages(panels);
  const current = findActive(panels, pathname, { basePath: BASE_PATH });
  const index = current
    ? pages.findIndex((page) => page.id === current.page.id)
    : -1;
  if (index === -1) return undefined;

  return { prev: toLink(pages[index - 1]), next: toLink(pages[index + 1]) };
}
