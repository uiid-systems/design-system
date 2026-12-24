import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/markdown/src/markdown/markdown.examples";

export const metadata: Metadata = {
  title: "Markdown",
};

export default function MarkdownPage() {
  return <ComponentPage of="markdown/markdown" examples={Examples} />;
}
