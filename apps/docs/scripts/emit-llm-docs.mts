/**
 * Writes the docs as plain markdown for language models and coding agents,
 * into `public/` so the site serves them as static files:
 *
 * - `{package}/{component}.md`: a component's page, with each live example
 *   replaced by its source
 * - `getting-started.md`: the home page
 * - `llms.txt`: an index of those files, one line each
 * - `llms-full.txt`: all of them in one file
 *
 * Run before `next dev` and `next build`. Node runs this file as it is, so its
 * imports name their `.ts` extension.
 */

import fs from "node:fs";
import path from "node:path";

import {
  readmeAsMarkdown,
  readmeSummary,
} from "../components/docs/component-readme.ts";

const APP = path.resolve(import.meta.dirname, "..");
const PACKAGES = path.resolve(APP, "../../packages");
const OUT = path.join(APP, "public");

const title = (markdown: string) =>
  /^# (.+)$/m.exec(markdown)?.[1].trim() ?? "";

type Page = { route: string; title: string; summary: string; markdown: string };

const home = fs.readFileSync(path.join(APP, "content/home.md"), "utf8");
const pages: Page[] = [
  {
    route: "/getting-started",
    title: "Getting started",
    summary: "Install, the stylesheet, and the ideas every component shares.",
    markdown: readmeAsMarkdown(home, ""),
  },
];

/** Component pages by package, for the index's sections. */
const groups = new Map<string, Page[]>();

for (const file of fs.globSync("*/src/*/README.md", { cwd: PACKAGES }).sort()) {
  const [pkg, , component] = file.split(path.sep);
  const dir = path.join(PACKAGES, pkg, "src", component);
  const readme = fs.readFileSync(path.join(dir, "README.md"), "utf8");
  const examples = fs.readFileSync(
    path.join(dir, `${component}.examples.tsx`),
    "utf8",
  );
  const page = {
    route: `/${pkg}/${component}`,
    title: title(readme),
    summary: readmeSummary(readme),
    markdown: readmeAsMarkdown(readme, examples, `${pkg}/${component}`),
  };

  pages.push(page);
  groups.set(pkg, [...(groups.get(pkg) ?? []), page]);
}

const write = (file: string, text: string) => {
  const target = path.join(OUT, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, text);
};

// Only this script writes markdown into `public/`, so a page that no longer
// exists does not linger there. Other text files, such as a robots.txt, are
// not its to remove.
for (const file of fs.globSync(["**/*.md", "llms.txt", "llms-full.txt"], {
  cwd: OUT,
})) {
  fs.rmSync(path.join(OUT, file));
}

for (const page of pages) write(`${page.route}.md`, page.markdown);

const line = (page: Page) =>
  `- [${page.title}](${page.route}.md): ${page.summary}`;

write(
  "llms.txt",
  [
    "# UIID",
    "",
    `> ${readmeSummary(home)}`,
    "",
    "Every component page of these docs is also served as markdown: add `.md` to its URL. Each component page has the import, examples with their source, a props table, and accessibility notes and gotchas. An example shows the component and the constants it uses from its file, without the imports: every component comes from `@uiid/design-system`, and every icon from `@uiid/design-system/icons/{name}`. `/llms-full.txt` is all of them in one file.",
    "",
    "## Docs",
    "",
    line(pages[0]),
    ...[...groups].flatMap(([pkg, group]) => [
      "",
      `## @uiid/${pkg}`,
      "",
      ...group.map(line),
    ]),
    "",
  ].join("\n"),
);

write("llms-full.txt", pages.map((page) => page.markdown).join("\n---\n\n"));

console.log(
  `Wrote ${pages.length} markdown pages, llms.txt and llms-full.txt.`,
);
