import { BASE_PATH, type AppResolvedNav } from "../../nav";
import { findActive, toNavHref } from "../../navigation/model";

// Relative imports, not `@/`, so `nav.test.ts` can run this without the app's alias.

const HOME_ROUTE = "/";

export type BreadcrumbItem = { label: string; value: string };

/**
 * The trail for a pathname, read from the nav model: the home page, then the
 * active page. The home page is its own whole trail. A group has no page of
 * its own in the docs, so it gets no crumb: every crumb but the last is a
 * link, and it would have nowhere to go. A path outside the nav has no trail.
 */
export function breadcrumbItems(
  panels: AppResolvedNav,
  pathname: string,
): BreadcrumbItem[] {
  const active = findActive(panels, pathname, { basePath: BASE_PATH });
  if (!active) return [];

  const home = findActive(panels, BASE_PATH + HOME_ROUTE, {
    basePath: BASE_PATH,
  })?.page;
  const pages =
    home && home.id !== active.page.id ? [home, active.page] : [active.page];

  return pages.map((page) => ({
    label: page.label,
    value: toNavHref(page, { basePath: BASE_PATH }),
  }));
}
