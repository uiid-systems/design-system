import { DocsPage, Markdown } from "@/components/docs";

export default function HomePage() {
  return (
    <DocsPage>
      <Markdown file="README.md" />
    </DocsPage>
  );
}
