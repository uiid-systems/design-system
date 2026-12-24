import type {
  ResolvedNavKeys,
  ResolvedNavNode,
  ResolvedNavTree,
} from "./types";

/** A Cmd+K entry. With the default `string` id it's a plain search entry. */
export type NavSearchPage<Id extends string = string> = {
  id: Id;
  title: string;
  path: string;
  category?: string;
  keywords: string[];
};

/** `:` is legal in a query, so it stays readable in a link such as `?sort=name:desc`. */
const encode = (part: string) =>
  encodeURIComponent(part).replaceAll("%3A", ":");

function toQueryString(query: Record<string, string> | undefined): string {
  const pairs = Object.entries(query ?? {}).map(
    ([key, value]) => `${encode(key)}=${encode(value)}`,
  );
  return pairs.length > 0 ? `?${pairs.join("&")}` : "";
}

/** A page's link: its route under the base path (unless `absolute`), with its default `query`. */
export function toNavHref(
  page: { route: string; absolute?: true; query?: Record<string, string> },
  opts: { basePath: string },
): string {
  return (
    (page.absolute ? "" : opts.basePath) +
    page.route +
    toQueryString(page.query)
  );
}

function collect<K extends ResolvedNavKeys>(
  nodes: readonly ResolvedNavNode<K>[],
  category: string,
  basePath: string,
  pages: NavSearchPage<K["id"]>[],
): void {
  for (const node of nodes) {
    if (node.type === "group") {
      collect(node.children, node.label, basePath, pages);
    } else if (node.type === "page" && !node.disabled) {
      pages.push({
        id: node.id,
        title: node.label,
        path: toNavHref(node, { basePath }),
        category,
        keywords: [
          ...new Set(
            [node.label, node.id, category, ...(node.keywords ?? [])].map(
              (keyword) => keyword.toLowerCase(),
            ),
          ),
        ],
      });
      if (node.children) collect(node.children, category, basePath, pages);
    }
  }
}

/**
 * Every visible, enabled page in a resolved tree, in tree order, as Cmd+K entries. Groups, details
 * and externals are left out. A page's category is its nearest group's label, or its panel's label
 * when no group holds it.
 *
 * Keywords are lowercased, so a search can match them against a lowercased query,
 * and each appears once.
 */
export function toSearchPages<K extends ResolvedNavKeys>(
  panels: ResolvedNavTree<K>,
  opts: { basePath: string },
): NavSearchPage<K["id"]>[] {
  const pages: NavSearchPage<K["id"]>[] = [];
  for (const panel of panels)
    collect(panel.children, panel.label, opts.basePath, pages);
  return pages;
}
