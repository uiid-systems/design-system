import { describe, expect, it } from "vitest";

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
