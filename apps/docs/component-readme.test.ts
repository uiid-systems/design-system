import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import {
  parseReadme,
  readmeLinkToRoute,
} from "./components/docs/component-readme";

const README = [
  "# Button",
  "",
  "> A button.",
  "",
  "## Examples",
  "",
  "### With an icon",
  "",
  "Some text.",
  "",
  "<!-- example: WithIcon -->",
  "",
  "```md",
  "## Not a heading",
  "<!-- example: NotAnExample -->",
  "```",
  "",
  "## Gotchas",
  "",
  "### `render`",
].join("\n");

const PACKAGES = path.resolve(import.meta.dirname, "../../packages");

describe("parseReadme", () => {
  it("splits the markdown at each example marker", () => {
    expect(parseReadme(README).chunks.map((chunk) => chunk.type)).toEqual([
      "markdown",
      "example",
      "markdown",
    ]);
    expect(parseReadme(README).chunks[1]).toEqual({
      type: "example",
      name: "WithIcon",
      resettable: false,
    });
    expect(parseReadme("<!-- example: Basic resettable -->").chunks[0]).toEqual(
      { type: "example", name: "Basic", resettable: true },
    );
  });

  it("lists ## headings as sections and ### headings as their parts", () => {
    expect(parseReadme(README).sections).toEqual([
      {
        id: "examples",
        label: "Examples",
        children: [{ id: "with-an-icon", label: "With an icon" }],
      },
      {
        id: "gotchas",
        label: "Gotchas",
        children: [{ id: "render", label: "render" }],
      },
    ]);
  });
});

describe("readmeLinkToRoute", () => {
  it("sends a link to another component's README to its docs page", () => {
    expect(readmeLinkToRoute("../group/README.md", "layout/stack")).toBe(
      "/layout/group",
    );
    expect(
      readmeLinkToRoute("../../../cards/src/card/README.md", "forms/select"),
    ).toBe("/cards/card");
  });

  it("leaves any other link alone", () => {
    expect(readmeLinkToRoute("https://base-ui.com", "layout/stack")).toBe(
      "https://base-ui.com",
    );
  });
});

/** Every component directory that has a README, as `[of, directory]`. */
const components = fs
  .globSync("*/src/*/README.md", { cwd: PACKAGES })
  .sort()
  .map((file) => {
    const [pkg, , component] = file.split(path.sep);
    return [`${pkg}/${component}`, path.join(PACKAGES, pkg, "src", component)];
  });

describe.each(components)("the %s README", (of, dir) => {
  const component = path.basename(dir);
  const { chunks, sections } = parseReadme(
    fs.readFileSync(path.join(dir, "README.md"), "utf8"),
  );
  const examples = fs.readFileSync(
    path.join(dir, `${component}.examples.tsx`),
    "utf8",
  );

  it("places only examples its examples file exports", () => {
    for (const chunk of chunks) {
      if (chunk.type !== "example") continue;
      expect(examples).toMatch(
        new RegExp(`^export const ${chunk.name}\\b`, "m"),
      );
    }
  });

  it("has the Examples and Props sections every page has, in that order", () => {
    const ids = sections.map((section) => section.id);
    expect(ids).toContain("examples");
    expect(ids).toContain("props");
    expect(ids.indexOf("examples")).toBeLessThan(ids.indexOf("props"));
  });

  it("has no two headings with the same anchor", () => {
    const ids = sections.flatMap((section) => [
      section.id,
      ...section.children.map((child) => child.id),
    ]);
    expect(ids).toEqual([...new Set(ids)]);
  });
});
