import type { Metadata } from "next";

import { DocsPage, Markdown } from "@/components/docs";

export const metadata: Metadata = {
  title: "Changelog",
};

export default function ChangelogPage() {
  return (
    <DocsPage>
      <Markdown file="CHANGELOG.md" />
    </DocsPage>
  );
}
