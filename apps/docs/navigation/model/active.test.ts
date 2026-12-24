import { describe, expect, it } from "vitest";

import { findActive } from "./active";
import type { ResolvedNavTree } from "./types";

const TREE: ResolvedNavTree = [
  {
    id: "main",
    label: "Main",
    children: [
      { type: "page", id: "home", label: "Home", route: "/" },
      {
        type: "group",
        id: "guides",
        label: "Guides",
        children: [
          { type: "page", id: "guides-all", label: "All", route: "/guides" },
          {
            type: "page",
            id: "guides-start",
            label: "Start",
            route: "/guides/start",
          },
        ],
      },
      {
        type: "page",
        id: "items",
        label: "Items",
        route: "/items",
        children: [
          {
            type: "detail",
            id: "item-new",
            fallbackLabel: "New",
            route: "/items/new",
          },
          {
            type: "detail",
            id: "item",
            fallbackLabel: "Item",
            route: "/items/[id]",
          },
        ],
      },
      // The param route comes first, so only the static-over-param rule can pick `files-new`.
      { type: "page", id: "files-any", label: "File", route: "/files/[id]" },
      { type: "page", id: "files-new", label: "New file", route: "/files/new" },
      { type: "page", id: "twin-a", label: "Twin A", route: "/twin" },
      { type: "page", id: "twin-b", label: "Twin B", route: "/twin" },
      {
        type: "page",
        id: "account",
        label: "Account",
        route: "/account",
        absolute: true,
      },
      {
        type: "page",
        id: "locked",
        label: "Locked",
        route: "/locked",
        disabled: true,
      },
    ],
  },
];

const at = (pathname: string, basePath = "") =>
  findActive(TREE, pathname, { basePath });

describe("findActive", () => {
  it("matches a page at its own route, with its group and panel", () => {
    const active = at("/guides/start");
    expect(active?.page.id).toBe("guides-start");
    expect(active?.group?.id).toBe("guides");
    expect(active?.panel.id).toBe("main");
  });

  it("matches the root route only at the root", () => {
    expect(at("/")?.page.id).toBe("home");
    expect(at("/missing")).toBeUndefined();
  });

  it("matches a path below a page", () => {
    expect(at("/guides/start/install")?.page.id).toBe("guides-start");
  });

  it("prefers the longer route, whichever comes first in the tree", () => {
    expect(at("/guides")?.page.id).toBe("guides-all");
    expect(at("/guides/start")?.page.id).toBe("guides-start");
    expect(at("/guides/other")?.page.id).toBe("guides-all");
  });

  it("does not match a sibling that only shares a prefix", () => {
    expect(at("/guidesmore")).toBeUndefined();
  });

  it("ignores trailing and repeated slashes", () => {
    expect(at("/guides/start/")?.page.id).toBe("guides-start");
    expect(at("//guides//start")?.page.id).toBe("guides-start");
  });

  it("ignores the query string and the hash", () => {
    expect(at("/guides/start?tab=1")?.page.id).toBe("guides-start");
    expect(at("/guides/start#install")?.page.id).toBe("guides-start");
  });

  it("makes a detail's parent page active, for a static or a param route", () => {
    expect(at("/items/new")?.page.id).toBe("items");
    expect(at("/items/42")?.page.id).toBe("items");
  });

  it("never makes a disabled page active", () => {
    expect(at("/locked")).toBeUndefined();
  });

  it("matches under a base path, and not outside it", () => {
    expect(at("/app/guides/start", "/app")?.page.id).toBe("guides-start");
    expect(at("/guides/start", "/app")).toBeUndefined();
  });

  it("prefers a static segment to a param at the same length", () => {
    expect(at("/files/new")?.page.id).toBe("files-new");
    expect(at("/files/42")?.page.id).toBe("files-any");
  });

  it("gives a tie to the first page in tree order", () => {
    expect(at("/twin")?.page.id).toBe("twin-a");
  });

  it("matches an absolute route outside the base path only", () => {
    expect(at("/account", "/app")?.page.id).toBe("account");
    expect(at("/app/account", "/app")).toBeUndefined();
  });
});
