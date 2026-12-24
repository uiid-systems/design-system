/**
 * The format of a component's README, which is also its docs page, and the
 * pure helpers that read it. The docs app renders a README with these, and
 * `emit-component-docs.ts` turns one into plain markdown.
 */

/** A `##` section of a README, and the `###` headings inside it. */
export type ReadmeSection = {
  id: string;
  label: string;
  children: { id: string; label: string }[];
};

/** A stretch of a README: markdown to render, or the place a live example goes. */
export type ReadmeChunk =
  | { type: "markdown"; text: string }
  | { type: "example"; name: string; resettable: boolean };

/**
 * A line that is only `<!-- example: Name -->`. GitHub and Storybook show
 * nothing for it. `<!-- example: Name resettable -->` adds a reset button, for
 * an example that animates when it mounts.
 */
const EXAMPLE_MARKER =
  /^<!--\s*example:\s*([A-Za-z0-9_]+)(\s+resettable)?\s*-->$/;
const FENCE = /^\s*(```|~~~)/;
const HEADING = /^(##|###)\s+(.+?)\s*#*$/;

/** A heading's text as it reads: no backticks, emphasis marks or link targets. */
const headingLabel = (source: string) =>
  source
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[`*_]/g, "")
    .trim();

/**
 * The id the Markdown component gives a heading. It mirrors markdown-to-jsx's
 * own slug for the characters READMEs use, so the table of contents links land.
 */
export const headingId = (label: string) =>
  label
    .replace(/[^a-z0-9- ]/gi, "")
    .replace(/ /g, "-")
    .toLowerCase();

/**
 * Splits a component README at its example markers, and lists its `##` and
 * `###` headings for the table of contents. Lines inside a code fence are
 * never read as a marker or a heading.
 */
export function parseReadme(markdown: string): {
  chunks: ReadmeChunk[];
  sections: ReadmeSection[];
} {
  const chunks: ReadmeChunk[] = [];
  const sections: ReadmeSection[] = [];
  let lines: string[] = [];
  let fenced = false;

  const flush = () => {
    const text = lines.join("\n").trim();
    if (text) chunks.push({ type: "markdown", text });
    lines = [];
  };

  for (const line of markdown.split("\n")) {
    if (FENCE.test(line)) fenced = !fenced;

    const marker = fenced ? null : EXAMPLE_MARKER.exec(line.trim());
    if (marker) {
      flush();
      chunks.push({
        type: "example",
        name: marker[1],
        resettable: Boolean(marker[2]),
      });
      continue;
    }

    const heading = fenced ? null : HEADING.exec(line);
    if (heading) {
      const label = headingLabel(heading[2]);
      const entry = { id: headingId(label), label };
      const section = sections.at(-1);
      if (heading[1] === "###" && section) section.children.push(entry);
      else sections.push({ ...entry, children: [] });
    }

    lines.push(line);
  }
  flush();

  return { chunks, sections };
}

/**
 * Where a link to a component's README goes on the docs site. `../group/README.md`
 * from `layout/stack` is `/layout/group`, and any longer path that ends in
 * `{package}/src/{component}/README.md` is `/{package}/{component}`. Any other
 * link is returned as it is.
 */
export function readmeLinkToRoute(href: string, of?: string) {
  const match = /^((?:\.\.\/)+)(.+)\/README\.md(#.*)?$/.exec(href);
  if (!match) return href;

  const parts = match[2].split("/");
  const hash = match[3] ?? "";
  // One level up from a component is its sibling, in the same package.
  if (of && match[1] === "../" && parts.length === 1)
    return `/${of.split("/")[0]}/${parts[0]}${hash}`;
  if (parts.length >= 3 && parts.at(-2) === "src")
    return `/${parts.at(-3)}/${parts.at(-1)}${hash}`;
  return href;
}

/** A named export's source, cut from the text of a component's examples file. */
export function exampleSource(examples: string, name: string) {
  const start = examples.search(new RegExp(`^export const ${name}\\b`, "m"));
  if (start === -1) return undefined;

  const next = examples.slice(start + 1).search(/^export const /m);
  const end = next === -1 ? examples.length : start + 1 + next;

  // A comment at the end of the slice introduces the next export, not this one.
  return examples
    .slice(start, end)
    .replace(/(\s*(\/\*[\s\S]*?\*\/|\/\/[^\n]*))+\s*$/, "")
    .trimEnd();
}

/**
 * A README as plain markdown for a reader that cannot run the examples: each
 * example marker becomes the example's source in a code block, and a link to
 * another component's README becomes `link(route)`, where the route is
 * `/{package}/{component}`.
 */
export function readmeAsMarkdown(
  readme: string,
  examples: string,
  { of, link }: { of?: string; link: (route: string) => string },
) {
  const blocks = parseReadme(readme).chunks.map((chunk) => {
    if (chunk.type === "markdown") {
      return chunk.text.replace(
        /\]\(([^)\s]*README\.md[^)\s]*)\)/g,
        (original, href: string) => {
          const [route, hash] = readmeLinkToRoute(href, of).split("#");
          return route.startsWith("/")
            ? `](${link(route)}${hash ? `#${hash}` : ""})`
            : original;
        },
      );
    }

    const source = exampleSource(examples, chunk.name);
    if (!source) {
      throw new Error(`No example named "${chunk.name}" for ${of ?? "page"}.`);
    }
    return `\`\`\`tsx\n${source}\n\`\`\``;
  });

  return `${blocks.join("\n\n")}\n`;
}

/** The `>` summary under a README's title, as one line of plain text. */
export function readmeSummary(readme: string) {
  const line = readme.split("\n").find((text) => text.startsWith("> "));
  return (line ?? "")
    .slice(2)
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .trim();
}
