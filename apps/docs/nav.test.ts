import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { breadcrumbItems } from "./components/breadcrumbs/breadcrumbs.utils";
import { pagerLinks, pagerPages } from "./components/docs/pager.utils";
import { APP_PANELS, BASE_PATH } from "./nav";
import { findActive, toNavHref } from "./navigation/model";

type Node = (typeof APP_PANELS)[number]["children"][number];
type Page = Extract<Node, { type: "page" }>;
type Group = Extract<Node, { type: "group" }>;

const isPage = (node: Node): node is Page => node.type === "page";

const nodes: Node[] = APP_PANELS.flatMap((panel) => panel.children);
const groups = nodes.filter((node): node is Group => node.type === "group");
const pages = nodes.flatMap((node) =>
  node.type === "group"
    ? node.children.filter(isPage)
    : isPage(node)
      ? [node]
      : [],
);

const activeAt = (pathname: string) =>
  findActive(APP_PANELS, pathname, { basePath: BASE_PATH });

/** Rules the docs app's own nav config must keep. */
describe("APP_PANELS", () => {
  it("has unique ids, which the sidebar keys its rows and open groups by", () => {
    const ids = [...groups, ...pages].map((node) => node.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has unique routes", () => {
    const routes = pages.map((page) => page.route);
    expect(new Set(routes).size).toBe(routes.length);
  });

  it("starts every route with a slash", () => {
    for (const page of pages) expect(page.route).toMatch(/^\//);
  });

  it("puts a component page under its package's route", () => {
    for (const group of groups) {
      for (const page of group.children.filter(isPage)) {
        expect(page.route).toMatch(new RegExp(`^/${group.id}/[a-z-]+$`));
      }
    }
  });

  it("holds only pages and one level of groups, which is all the pager and this test read", () => {
    for (const node of nodes) expect(["page", "group"]).toContain(node.type);
    for (const group of groups) {
      for (const child of group.children) expect(child.type).toBe("page");
    }
  });

  it("finds each page active at its own link", () => {
    for (const page of pages) {
      const href = toNavHref(page, { basePath: BASE_PATH });
      expect(activeAt(href)?.page.id).toBe(page.id);
    }
  });

  it("finds a component page's group, for the breadcrumbs and the open group", () => {
    const active = activeAt("/layout/box");
    expect(active?.group?.label).toBe("Layout");
    expect(active?.page.label).toBe("Box");
  });

  it("finds no group for a top-level page, and no page for an unknown path", () => {
    expect(activeAt("/changelog")?.group).toBeUndefined();
    expect(activeAt("/missing")).toBeUndefined();
  });
});

/** Every route the app's `app/` folder serves, with route groups such as `(components)` left out. */
const servedRoutes = () => {
  const app = path.join(import.meta.dirname, "app");
  return fs
    .readdirSync(app, { recursive: true, encoding: "utf8" })
    .filter((file) => /(^|[\\/])page\.(mdx|tsx)$/.test(file))
    .map((file) => {
      const segments = path
        .dirname(file)
        .split(path.sep)
        .filter((segment) => segment !== "." && !/^\(.*\)$/.test(segment));
      return `/${segments.join("/")}`;
    })
    .sort();
};

describe("the nav and the app's pages", () => {
  it("names every page the app serves, and no page it does not", () => {
    const routes = pages.map((page) => page.route).sort();
    expect(routes).toEqual(servedRoutes());
  });
});

describe("pagerLinks", () => {
  const stepped = pagerPages(APP_PANELS);
  const first = stepped[0];
  const last = stepped.at(-1);

  it("steps through every page in a group, and no top-level page", () => {
    expect(stepped.map((page) => page.id)).toEqual(
      groups.flatMap((group) => group.children.map((child) => child.id)),
    );
  });

  it("gives a top-level page and an unknown path no pager", () => {
    expect(pagerLinks(APP_PANELS, "/")).toBeUndefined();
    expect(pagerLinks(APP_PANELS, "/changelog")).toBeUndefined();
    expect(pagerLinks(APP_PANELS, "/missing")).toBeUndefined();
  });

  it("leaves the first page without a previous one, and the last without a next", () => {
    expect(pagerLinks(APP_PANELS, first.route)?.prev).toBeUndefined();
    expect(pagerLinks(APP_PANELS, first.route)?.next?.href).toBe(
      stepped[1].route,
    );
    expect(pagerLinks(APP_PANELS, last!.route)?.next).toBeUndefined();
  });

  it("crosses from the last page of one group to the first of the next", () => {
    const [layout, typography] = groups;
    const end = layout.children.filter(isPage).at(-1)!;
    const start = typography.children.filter(isPage)[0];
    expect(pagerLinks(APP_PANELS, end.route)?.next).toEqual({
      label: start.label,
      href: start.route,
    });
    expect(pagerLinks(APP_PANELS, start.route)?.prev?.href).toBe(end.route);
  });
});

describe("breadcrumbItems", () => {
  const trail = (pathname: string) =>
    breadcrumbItems(APP_PANELS, pathname).map((crumb) => crumb.label);

  it("gives the home page a trail of itself, once", () => {
    expect(trail("/")).toEqual(["Home"]);
  });

  it("gives a top-level page a trail of Home and the page", () => {
    expect(trail("/changelog")).toEqual(["Home", "Changelog"]);
  });

  it("gives a component page a trail of Home and the page, with no crumb for its group", () => {
    expect(trail("/layout/box")).toEqual(["Home", "Box"]);
    expect(trail("/layout/box/extra")).toEqual(["Home", "Box"]);
  });

  it("gives a path outside the nav no trail", () => {
    expect(trail("/missing")).toEqual([]);
  });

  it("links every crumb to a page in the nav", () => {
    const routes = new Set(pages.map((page) => page.route));
    for (const pathname of ["/", "/changelog", "/layout/box"]) {
      for (const crumb of breadcrumbItems(APP_PANELS, pathname)) {
        expect(routes).toContain(crumb.value);
      }
    }
  });
});
