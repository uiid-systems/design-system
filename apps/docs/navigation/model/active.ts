import type {
  ResolvedNavKeys,
  ResolvedNavNode,
  ResolvedNavPanel,
  ResolvedNavTree,
} from "./types";

type GroupNode<K extends ResolvedNavKeys> = Extract<
  ResolvedNavNode<K>,
  { type: "group" }
>;
type PageNode<K extends ResolvedNavKeys> = Extract<
  ResolvedNavNode<K>,
  { type: "page" }
>;

export type ActiveNav<K extends ResolvedNavKeys = ResolvedNavKeys> = {
  panel: ResolvedNavPanel<K>;
  /** The active page's nearest group, if one holds it. */
  group?: GroupNode<K>;
  page: PageNode<K>;
};

/** One entry per matched segment: `true` for a static segment, `false` for a `[param]`. */
type Score = boolean[];

const isParam = (segment: string) =>
  segment.startsWith("[") && segment.endsWith("]");

/** Empty segments are dropped, so trailing and repeated slashes don't matter. */
const toSegments = (path: string) =>
  path.split("/").filter((segment) => segment !== "");

/** More segments wins. At the same length, the first segment that differs decides, and static beats param. */
function beats(a: Score, b: Score): boolean {
  if (a.length !== b.length) return a.length > b.length;
  const index = a.findIndex((isStatic, i) => isStatic !== b[i]);
  return index !== -1 && a[index] === true;
}

/**
 * Scores a route against a path, both as segments, or returns `undefined` when it doesn't match. A
 * route matches its own path and any path below it, except the root route, which only matches itself.
 */
function score(route: string[], path: readonly string[]): Score | undefined {
  if (route.length === 0) return path.length === 0 ? [] : undefined;
  if (route.length > path.length) return undefined;
  const result: Score = [];
  for (const [index, segment] of route.entries()) {
    if (isParam(segment)) result.push(false);
    else if (segment === path[index]) result.push(true);
    else return undefined;
  }
  return result;
}

type Owner<K extends ResolvedNavKeys> = {
  page: PageNode<K>;
  group: GroupNode<K> | undefined;
};

/**
 * The page a pathname is on, with its nearest group and its panel. The query string is ignored, a
 * `[param]` matches exactly one segment, and a page is active on its own route and any path below
 * it. The root route `/` only matches itself.
 *
 * A `detail` makes its parent page active. Disabled pages are never active. When several routes
 * match, the one with more segments wins (the base path's segments count as static). At the same
 * length, the first segment that differs decides, and a static segment beats a `[param]`. A tie
 * goes to the first in tree order.
 */
export function findActive<K extends ResolvedNavKeys>(
  panels: ResolvedNavTree<K>,
  pathname: string,
  opts: { basePath: string },
): ActiveNav<K> | undefined {
  const path = toSegments(pathname.split(/[?#]/, 1)[0] ?? "");
  const base = toSegments(opts.basePath);
  const relativePath = base.every((segment, index) => segment === path[index])
    ? path.slice(base.length)
    : undefined;
  const baseScore: Score = base.map(() => true);

  let best: { score: Score; active: ActiveNav<K> } | undefined;

  const consider = (
    panel: ResolvedNavPanel<K>,
    route: { route: string; absolute?: true },
    { page, group }: Owner<K>,
  ) => {
    const segments = toSegments(route.route);
    let candidate: Score | undefined;
    if (route.absolute) {
      candidate = score(segments, path);
    } else if (relativePath) {
      const routeScore = score(segments, relativePath);
      candidate = routeScore && [...baseScore, ...routeScore];
    }
    if (!candidate || (best && !beats(candidate, best.score))) return;
    best = {
      score: candidate,
      active: { panel, ...(group && { group }), page },
    };
  };

  const walk = (
    panel: ResolvedNavPanel<K>,
    nodes: readonly ResolvedNavNode<K>[],
    group: GroupNode<K> | undefined,
    owner: Owner<K> | undefined,
  ) => {
    for (const node of nodes) {
      if (node.type === "group") {
        walk(panel, node.children, node, owner);
      } else if (node.type === "page" && !node.disabled) {
        const self: Owner<K> = { page: node, group };
        consider(panel, node, self);
        if (node.children) walk(panel, node.children, group, self);
      } else if (node.type === "detail" && owner) {
        consider(panel, node, owner);
      }
    }
  };

  for (const panel of panels) walk(panel, panel.children, undefined, undefined);
  return best?.active;
}
