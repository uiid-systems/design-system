import type { TocSection } from "./on-this-page";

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
  sections: TocSection[];
} {
  const chunks: ReadmeChunk[] = [];
  const sections: TocSection[] = [];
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
