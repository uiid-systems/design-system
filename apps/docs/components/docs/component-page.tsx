import fs from "node:fs/promises";
import path from "node:path";

import { Markdown, Stack } from "@uiid/design-system";
import type { MarkdownOverrides } from "@uiid/design-system";
import Link from "next/link";

import {
  parseReadme,
  readmeLinkToRoute,
} from "../../../../packages/config/scripts/component-readme";
import { DocsPage } from "./docs-page";
import { Example } from "./example";
import { HighlightedCodeBlock } from "./highlighted-code-block";

const ROOT = path.resolve(process.cwd(), "../..");

type MarkdownPageProps = {
  /** Path to a markdown file, relative to the repo root */
  file: string;
  /** The component the file documents, e.g. "buttons/button", when it is a component's README */
  of?: string;
  /** The component's examples module. It may export helpers that are not examples. */
  examples?: Record<string, unknown>;
};

/**
 * A docs page rendered from one markdown file. Its `##` and `###` headings are
 * the table of contents, and a link to a component's README becomes a link to
 * that component's page. Where the file has an `<!-- example: Name -->` line,
 * the live example of that name goes in, with its source.
 */
export async function MarkdownPage({
  file,
  of,
  examples = {},
}: MarkdownPageProps) {
  // Every page using this is statically prerendered, so the markdown is read at
  // build time and baked into the HTML. Opt out of Turbopack's dependency
  // tracing, which would otherwise resolve the dynamic path to the whole repo.
  const markdown = await fs.readFile(
    path.join(/* turbopackIgnore: true */ ROOT, file),
    "utf-8",
  );
  const { chunks, sections } = parseReadme(markdown);

  const overrides: MarkdownOverrides = {
    codeBlock: HighlightedCodeBlock,
    a: ({ href, children, ...props }) => {
      const route = href ? readmeLinkToRoute(href, of) : undefined;
      // Only a README link became a page. Any other link, such as one to
      // `/llms.txt`, is a plain anchor, so the router does not treat it as one.
      return route && route !== href ? (
        <Link href={route} {...props}>
          {children}
        </Link>
      ) : (
        <a href={href} {...props}>
          {children}
        </a>
      );
    },
  };

  return (
    <DocsPage sections={sections}>
      <Stack data-slot="markdown-page" gap={6} w="full">
        {chunks.map((chunk, index) => {
          if (chunk.type === "markdown") {
            return (
              <Markdown key={index} overrides={overrides}>
                {chunk.text}
              </Markdown>
            );
          }

          const Live = examples[chunk.name] as React.ComponentType | undefined;
          if (!of || typeof Live !== "function") {
            throw new Error(
              `${file} places an example named "${chunk.name}", which its examples file does not export.`,
            );
          }

          return (
            <Example
              key={index}
              of={of}
              name={chunk.name}
              resettable={chunk.resettable}
            >
              <Live />
            </Example>
          );
        })}
      </Stack>
    </DocsPage>
  );
}

type ComponentPageProps = {
  /** Path to a component within packages, e.g. "buttons/button" */
  of: string;
  /** The component's examples module, for the live examples the README places */
  examples: Record<string, unknown>;
};

/** A component's docs page: its README, and nothing else. */
export function ComponentPage({ of, examples }: ComponentPageProps) {
  const [pkg, component] = of.split("/");
  return (
    <MarkdownPage
      file={path.join("packages", pkg, "src", component, "README.md")}
      of={of}
      examples={examples}
    />
  );
}
