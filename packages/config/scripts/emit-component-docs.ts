/**
 * Writes every component's README as plain markdown, for language models and
 * coding agents, with each live example replaced by its source:
 *
 * - `{package}/{component}.md`: one file a component
 * - `llms.txt`: an index of those files, one line each
 * - `llms-full.txt`: all of them in one file, with `--full`
 *
 * Usage, from the directory that owns the output:
 *
 *   node emit-component-docs.ts --out <dir> [--links root|relative] [--home <file>] [--full]
 *
 * - `--links root` (the default) writes links as `/buttons/button.md`, for a
 *   site that serves the files from its root. `relative` writes them relative
 *   to the file they are in, for a folder shipped inside a package.
 * - `--home` adds a getting-started page, written as `getting-started.md`.
 * - `--full` also writes `llms-full.txt`. It doubles the size of the output, so
 *   the folder a package ships goes without it.
 *
 * Node runs this file as it is, so its imports name their `.ts` extension.
 */

import fs from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";

import { readmeAsMarkdown, readmeSummary } from "./component-readme.ts";

const PACKAGES = path.resolve(import.meta.dirname, "../..");

const { values } = parseArgs({
  options: {
    out: { type: "string" },
    links: { type: "string", default: "root" },
    home: { type: "string" },
    full: { type: "boolean", default: false },
  },
});

if (!values.out || !["root", "relative"].includes(values.links)) {
  console.error(
    "Usage: emit-component-docs.ts --out <dir> [--links root|relative] [--home <file>] [--full]",
  );
  process.exit(1);
}

const OUT = path.resolve(values.out);

// The folder is cleared of old pages below, so it must be one this script owns.
if (fs.existsSync(path.join(OUT, "package.json"))) {
  console.error(
    `${values.out} is a package's root, not a folder for the docs.`,
  );
  process.exit(1);
}
const relative = values.links === "relative";

/** The link from the page at `from` to the page at `route`, both as `/{package}/{component}`. */
const linkFrom = (from: string) => (route: string) =>
  relative
    ? `${path.posix.relative(path.posix.dirname(from), route)}.md`
    : `${route}.md`;

const title = (markdown: string) =>
  /^# (.+)$/m.exec(markdown)?.[1].trim() ?? "";

type Page = { route: string; title: string; summary: string; markdown: string };

const pages: Page[] = [];
let intro = "A React component library built on Base UI.";

if (values.home) {
  const home = fs.readFileSync(path.resolve(values.home), "utf8");
  intro = readmeSummary(home);
  pages.push({
    route: "/getting-started",
    title: "Getting started",
    summary: "Install, the stylesheet, and the ideas every component shares.",
    markdown: readmeAsMarkdown(home, "", {
      link: linkFrom("/getting-started"),
    }),
  });
}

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
  const route = `/${pkg}/${component}`;
  const page = {
    route,
    title: title(readme),
    summary: readmeSummary(readme),
    markdown: readmeAsMarkdown(readme, examples, {
      of: `${pkg}/${component}`,
      link: linkFrom(route),
    }),
  };

  pages.push(page);
  groups.set(pkg, [...(groups.get(pkg) ?? []), page]);
}

const write = (file: string, text: string) => {
  const target = path.join(OUT, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, text);
};

// Only this script writes markdown into the folder, so a page that no longer
// exists does not linger there. Other text files, such as a robots.txt, are
// not its to remove.
if (fs.existsSync(OUT)) {
  for (const file of fs.globSync(["**/*.md", "llms.txt", "llms-full.txt"], {
    cwd: OUT,
  })) {
    fs.rmSync(path.join(OUT, file));
  }
}

for (const page of pages) write(`${page.route}.md`, page.markdown);

const indexLink = linkFrom("/llms");
const line = (page: Page) =>
  `- [${page.title}](${indexLink(page.route)}): ${page.summary}`;

write(
  "llms.txt",
  [
    "# UIID",
    "",
    `> ${intro}`,
    "",
    `${relative ? "Each component has one markdown file here. Import `@uiid/design-system/globals.css` once at the app's root: components render unstyled without it." : "Every component page of these docs is also served as markdown: add `.md` to its URL."} Each page has the import, examples with their source, a props table, and accessibility notes and gotchas. An example shows the component and the constants it uses from its file, without the imports: every component comes from \`@uiid/design-system\`, and every icon from \`@uiid/design-system/icons/{name}\`.${values.full ? " `llms-full.txt`, beside this file, is all of them in one." : ""}`,
    ...(values.home ? ["", "## Docs", "", line(pages[0])] : []),
    ...[...groups].flatMap(([pkg, group]) => [
      "",
      `## @uiid/${pkg}`,
      "",
      ...group.map(line),
    ]),
    "",
  ].join("\n"),
);

if (values.full) {
  write("llms-full.txt", pages.map((page) => page.markdown).join("\n---\n\n"));
}

console.log(
  `Wrote ${pages.length} markdown pages and llms.txt to ${path.relative(process.cwd(), OUT)}.`,
);
