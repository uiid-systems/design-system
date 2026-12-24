import fs from "node:fs/promises";
import path from "node:path";

import { Markdown, Stack } from "@uiid/design-system";
import type { MarkdownOverrides } from "@uiid/design-system";
import Link from "next/link";

import { parseReadme, readmeLinkToRoute } from "./component-readme";
import { DocsPage } from "./docs-page";
import { Example } from "./example";
import { HighlightedCodeBlock } from "./highlighted-code-block";

const PACKAGES_DIR = path.resolve(process.cwd(), "../../packages");

type ComponentPageProps = {
  /** Path to a component within packages, e.g. "buttons/button" */
  of: string;
  /** The component's examples module. It may export helpers that are not examples. */
  examples: Record<string, unknown>;
};

/**
 * A component's docs page, rendered from its README. The README is the whole
 * page: where it has an `<!-- example: Name -->` line, the live example of
 * that name goes in, with its source. Its `##` and `###` headings are the
 * table of contents.
 */
export async function ComponentPage({ of, examples }: ComponentPageProps) {
  const [pkg, component] = of.split("/");
  const markdown = await fs.readFile(
    path.join(
      /* turbopackIgnore: true */ PACKAGES_DIR,
      pkg,
      "src",
      component,
      "README.md",
    ),
    "utf-8",
  );
  const { chunks, sections } = parseReadme(markdown);

  const overrides: MarkdownOverrides = {
    codeBlock: HighlightedCodeBlock,
    a: ({ href, children, ...props }) => {
      const route = href ? readmeLinkToRoute(href, of) : undefined;
      return route?.startsWith("/") ? (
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
      <Stack data-slot="component-page" gap={6} w="full">
        {chunks.map((chunk, index) => {
          if (chunk.type === "markdown") {
            return (
              <Markdown key={index} overrides={overrides}>
                {chunk.text}
              </Markdown>
            );
          }

          const Live = examples[chunk.name] as React.ComponentType | undefined;
          if (typeof Live !== "function") {
            throw new Error(
              `${of}/README.md places an example named "${chunk.name}", which ${component}.examples.tsx does not export.`,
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
