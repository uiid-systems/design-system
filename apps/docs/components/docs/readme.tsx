import fs from "node:fs/promises";
import path from "node:path";

import { Markdown as MarkdownText } from "@uiid/design-system";
import type { MarkdownOverrides } from "@uiid/design-system";

import { HighlightedCodeBlock } from "./highlighted-code-block";

const ROOT = path.resolve(process.cwd(), "../..");

const OVERRIDES: MarkdownOverrides = { codeBlock: HighlightedCodeBlock };

type MarkdownProps = {
  /** Path to a markdown file, relative to the repo root */
  file: string;
};

/** Renders a repo markdown file, such as the changelog, as a page's text. */
export async function Markdown({ file }: MarkdownProps) {
  // Every page using this is statically prerendered, so the markdown is read at
  // build time and baked into the HTML. Opt out of Turbopack's dependency
  // tracing, which would otherwise resolve the dynamic path to the whole repo.
  const markdown = await fs.readFile(
    path.join(/* turbopackIgnore: true */ ROOT, file),
    "utf-8",
  );

  return (
    <MarkdownText data-slot="readme" overrides={OVERRIDES}>
      {markdown}
    </MarkdownText>
  );
}
