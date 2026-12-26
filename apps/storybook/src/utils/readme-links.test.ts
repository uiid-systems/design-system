import fs from "node:fs";
import path from "node:path";

import buttonReadme from "../../../../packages/buttons/src/button/README.md?raw";
import storybookConfig from "../../.storybook/main";
import { docsPageId, linkReadmeToDocsPages, readmeLinks } from "./readme-links";

// `viteFinal` regenerates the token CSS and icon modules, which the browser
// tests running alongside this file are reading.
vi.mock("@uiid/config/scripts/emit-generated-sources.ts", () => ({
  emitGeneratedSources: vi.fn(),
}));

const ROOT = path.resolve(import.meta.dirname, "../../../..");
const STORIES = path.join(ROOT, "apps/storybook/stories");
const README_IMPORT =
  /from "(?:\.\.\/)+(packages\/([\w-]+)\/src\/([\w-]+)\/README\.md)\?raw"/;

/** Every component's docs page, as `[file, mdx]`. The others set their own title. */
const pages = fs
  .globSync("*/*.mdx", { cwd: STORIES })
  .map((file) => [file, fs.readFileSync(path.join(STORIES, file), "utf8")])
  .filter(([, mdx]) => mdx.includes("<Meta of={"));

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

  it("answers a raw README import in Vite, ahead of Vite's own loader", () => {
    expect(buttonReadme).toMatch(/^# Button\n/);
    expect(buttonReadme).toContain(
      "](?path=/docs/buttons-toggle-button--docs)",
    );
  });

  it("is one of Storybook's Vite plugins", async () => {
    const config = await storybookConfig.viteFinal!({}, {} as never);
    expect(config.plugins).toContainEqual(
      expect.objectContaining({ name: "uiid:readme-links" }),
    );
  });

  it("watches the README, so the dev server picks up an edit", () => {
    const addWatchFile = vi.fn();
    load.call({ addWatchFile }, `${readme}?raw`);
    expect(addWatchFile).toHaveBeenCalledWith(readme);
  });

  it("ignores every other module", () => {
    const context = { addWatchFile: vi.fn() };
    const other = `${path.join(ROOT, "README.md")}?raw`;
    expect(load.call(context, readme)).toBeUndefined();
    expect(load.call(context, other)).toBeUndefined();
  });
});

describe.each(pages)("the docs page %s", (_file, mdx) => {
  const [, file, pkg, component] = README_IMPORT.exec(mdx) ?? [];
  const readme = file && fs.readFileSync(path.join(ROOT, file), "utf8");

  it("renders a component's README", () => {
    expect(readme).toBeTruthy();
  });

  it("has one heading named Props", () => {
    const headings = `${readme}\n${mdx}`.match(/^#+ Props$/gm);
    expect(headings).toHaveLength(1);
  });

  it("links only to components that have a docs page", () => {
    expect(
      linkReadmeToDocsPages(readme ?? "", `${pkg}/${component}`),
    ).not.toMatch(/\]\([^)\s]*README\.md/);
  });
});
