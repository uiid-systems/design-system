import fs from "node:fs";
import path from "node:path";

import { docsPageId, linkReadmeToDocsPages, readmeLinks } from "./readme-links";

const ROOT = path.resolve(import.meta.dirname, "../../../..");
const STORIES = path.join(ROOT, "apps/storybook/stories");
const README_IMPORT =
  /from "(?:\.\.\/)+(packages\/([\w-]+)\/src\/([\w-]+)\/README\.md)\?raw"/;

/** Every docs page that renders a component's README, as `[of, mdx, readme]`. */
const pages = fs.globSync("*/*.mdx", { cwd: STORIES }).flatMap((file) => {
  const mdx = fs.readFileSync(path.join(STORIES, file), "utf8");
  const match = README_IMPORT.exec(mdx);
  if (!match) return [];
  const readme = fs.readFileSync(path.join(ROOT, match[1]), "utf8");
  return [[`${match[2]}/${match[3]}`, mdx, readme] as const];
});

describe("docsPageId", () => {
  it("reads the page's id from its stories' title", () => {
    expect(docsPageId("/buttons/toggle-button")).toBe(
      "buttons-toggle-button--docs",
    );
    // Titled "Cards/CollapsibleCard", so the id is not the file's name.
    expect(docsPageId("/cards/collapsible-card")).toBe(
      "cards-collapsiblecard--docs",
    );
  });

  it("finds no page for a component that has none", () => {
    expect(docsPageId("/buttons/nothing")).toBeUndefined();
  });
});

describe("linkReadmeToDocsPages", () => {
  it("sends a link to another README to that component's docs page", () => {
    expect(
      linkReadmeToDocsPages(
        "[A](../toggle-button/README.md) [B](../../../layout/src/box/README.md#props)",
        "buttons/button",
      ),
    ).toBe(
      "[A](?path=/docs/buttons-toggle-button--docs) [B](?path=/docs/layout-box--docs#props)",
    );
  });

  it("leaves every other link alone", () => {
    const markdown =
      "[A](#props) [B](https://uiid.dev) [C](../nothing/README.md)";
    expect(linkReadmeToDocsPages(markdown, "buttons/button")).toBe(markdown);
  });
});

describe("readmeLinks", () => {
  const { load } = readmeLinks();
  const readme = path.join(ROOT, "packages/buttons/src/button/README.md");

  it("serves a component README's raw text with its links rewritten", () => {
    const { code } = load(`${readme}?raw`)!;
    expect(code).toMatch(/^export default "# Button\\n/);
    expect(code).toContain("](?path=/docs/buttons-toggle-button--docs)");
  });

  it("ignores every other module", () => {
    expect(load(readme)).toBeUndefined();
    expect(load(`${path.join(ROOT, "README.md")}?raw`)).toBeUndefined();
  });
});

it("finds the docs pages", () => {
  expect(pages.length).toBeGreaterThan(40);
});

describe.each(pages)("the %s docs page", (of, mdx, readme) => {
  it("has one heading named Props", () => {
    const headings = `${readme}\n${mdx}`.match(/^#+ Props$/gm);
    expect(headings).toHaveLength(1);
  });

  it("links only to components that have a docs page", () => {
    expect(linkReadmeToDocsPages(readme, of)).not.toMatch(
      /\]\([^)\s]*README\.md/,
    );
  });
});
