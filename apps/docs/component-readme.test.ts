import fs from "node:fs";
import path from "node:path";

import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import {
  exampleSource,
  parseReadme,
  readmeAsMarkdown,
  readmeLinkToRoute,
  readmeSummary,
} from "../../packages/config/scripts/component-readme";
import { Markdown } from "../../packages/markdown/src/markdown/markdown";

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

  it("sends a link from outside the packages to the same page", () => {
    expect(
      readmeLinkToRoute("../../../packages/layout/src/stack/README.md"),
    ).toBe("/layout/stack");
  });

  it("keeps a link's anchor", () => {
    expect(readmeLinkToRoute("../box/README.md#props", "layout/stack")).toBe(
      "/layout/box#props",
    );
  });

  it("leaves any other link alone", () => {
    expect(readmeLinkToRoute("https://base-ui.com", "layout/stack")).toBe(
      "https://base-ui.com",
    );
  });
});

describe("readmeAsMarkdown", () => {
  const examples = [
    "export const WithIcon = () => <Button />;",
    "",
    "/* About the next one. */",
    "export const Other = () => null;",
  ].join("\n");

  it("puts an example's source where its marker was, without the next export's comment", () => {
    expect(exampleSource(examples, "WithIcon")).toBe(
      "export const WithIcon = () => <Button />;",
    );
    const markdown = readmeAsMarkdown(README, examples, {
      of: "buttons/button",
      link: (route) => `${route}.md`,
    });
    expect(markdown).toContain(
      "```tsx\nexport const WithIcon = () => <Button />;\n```",
    );
    expect(markdown).not.toContain("<!-- example: WithIcon -->");
    // A marker inside a code fence is text, and stays.
    expect(markdown).toContain("<!-- example: NotAnExample -->");
  });

  it("points a link to another README at that component's markdown page", () => {
    expect(
      readmeAsMarkdown("See [Group](../group/README.md#props).", "", {
        of: "layout/stack",
        link: (route) => `..${route}.md`,
      }),
    ).toBe("See [Group](../layout/group.md#props).\n");
  });

  it("keeps an example whole when it holds a comment or a URL", () => {
    const source = [
      "export const A = () => (",
      "  <Box>",
      "    {/* inner */}",
      '    <a href="https://example.com" />',
      "  </Box>",
      ");",
      "",
      "/* next */",
      "export const B = 1;",
    ].join("\n");
    expect(exampleSource(source, "A")).toBe(
      source.slice(0, source.indexOf("\n\n/* next */")),
    );
    expect(exampleSource(source, "B")).toBe("export const B = 1;");
  });

  it("puts the constants and helpers an example uses above it", () => {
    const source = [
      'const COLORS = ["red"] as const;',
      "const Swatch = () => COLORS[0];",
      "const Unused = 1;",
      "",
      "export const A = () => <Swatch />;",
    ].join("\n");
    expect(exampleSource(source, "A")).toBe(
      [
        'const COLORS = ["red"] as const;',
        "const Swatch = () => COLORS[0];",
        "export const A = () => <Swatch />;",
      ].join("\n\n"),
    );
  });

  it("puts an exported constant or example that an example uses above it", () => {
    const source = [
      'export const SAMPLE = "text";',
      "export const Default = () => <p>{SAMPLE}</p>;",
      "export const Loud = () => <Default loud />;",
      "export const Label = () => <p>Default</p>;",
    ].join("\n");
    expect(exampleSource(source, "Loud")).toBe(
      source.split("\n").slice(0, 3).join("\n\n"),
    );
    // The word in the text is not a use of the example of that name.
    expect(exampleSource(source, "Label")).toBe(
      "export const Label = () => <p>Default</p>;",
    );
  });

  it("does not read a line of a code sample in a string as a declaration", () => {
    const source = [
      "const SAMPLE = `",
      "export const Inner = 1;",
      "`;",
      "",
      "export const A = () => SAMPLE;",
    ].join("\n");
    expect(exampleSource(source, "Inner")).toBeUndefined();
    expect(exampleSource(source, "A")).toBe(source.replace("`;\n\n", "`;\n\n"));
  });

  it("fails on a marker that names no example", () => {
    expect(() =>
      readmeAsMarkdown(README, "", { link: (route) => route }),
    ).toThrow(/WithIcon/);
  });

  it("reads the summary as plain text", () => {
    expect(
      readmeSummary("# A\n\n> Built on [Base UI](https://base-ui.com/)."),
    ).toBe("Built on Base UI.");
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

describe("the home page", () => {
  const home = fs.readFileSync(
    path.join(import.meta.dirname, "content/home.md"),
    "utf8",
  );

  it("links only to components that have a page", () => {
    const links = [...home.matchAll(/\]\(([^)\s]*README\.md[^)\s]*)\)/g)];
    expect(links.length).toBeGreaterThan(0);
    const routes = new Set(components.map(([name]) => `/${name}`));
    for (const [, href] of links) {
      expect(routes, href).toContain(readmeLinkToRoute(href).split("#")[0]);
    }
  });

  it("links to every component in its Components table", () => {
    // Only the table counts: a link in the guide's prose does not list a component.
    const section = home
      .split(/^## /m)
      .find((s) => s.startsWith("Components\n"));
    const table = section?.match(/^\|.*$/gm)?.join("\n") ?? "";
    const linked = new Set(
      [...table.matchAll(/\]\(([^)\s]*README\.md[^)\s]*)\)/g)].map(
        ([, href]) => readmeLinkToRoute(href).split("#")[0],
      ),
    );
    const missing = components
      .map(([name]) => `/${name}`)
      .filter((route) => !linked.has(route));
    expect(missing).toEqual([]);
  });
});

describe.each(components)("the %s README", (of, dir) => {
  const component = path.basename(dir);
  const readme = fs.readFileSync(path.join(dir, "README.md"), "utf8");
  const { chunks, sections } = parseReadme(readme);
  const markdown = chunks.flatMap((chunk) =>
    chunk.type === "markdown" ? [chunk.text] : [],
  );
  const html = markdown
    .map((text) => renderToStaticMarkup(createElement(Markdown, null, text)))
    .join("");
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

  it("places at least one example, and has no comment that is not a marker", () => {
    expect(chunks.some((chunk) => chunk.type === "example")).toBe(true);
    // A mistyped marker stays in the markdown, where it would show nothing.
    const outsideFences = markdown
      .join("\n")
      .replace(/^\s*(```|~~~)[\s\S]*?^\s*\1.*$/gm, "");
    expect(outsideFences).not.toMatch(/^\s*<!--/m);
  });

  it("lists its headings under the ids the page renders, with none repeated", () => {
    const rendered = [...html.matchAll(/<h([1-3])[^>]*\sid="([^"]+)"/g)];
    const listed = sections.flatMap((section) => [
      section.id,
      ...section.children.map((child) => child.id),
    ]);
    expect(listed).toEqual(
      rendered.filter(([, level]) => level !== "1").map(([, , id]) => id),
    );
    // The title's id counts too: a part named after the component would share it.
    const ids = rendered.map(([, , id]) => id);
    expect(ids).toEqual([...new Set(ids)]);
  });

  it("links only to READMEs of components that have a page", () => {
    const routes = new Set(components.map(([name]) => `/${name}`));
    for (const [, href] of readme.matchAll(
      /\]\(([^)\s]*README\.md[^)\s]*)\)/g,
    )) {
      const route = readmeLinkToRoute(href, of).split("#")[0];
      expect(routes, `${href} in ${of}`).toContain(route);
    }
  });

  it("has a page that renders this component and its examples", () => {
    const page = fs.readFileSync(
      path.join(import.meta.dirname, "app/(components)", of, "page.tsx"),
      "utf8",
    );
    expect(page).toContain(`of="${of}"`);
    expect(page).toContain(
      `packages/${of.replace("/", "/src/")}/${component}.examples"`,
    );
  });
});
