import fs from "node:fs";
import path from "node:path";

import { rewriteReadmeLinks } from "@uiid/config/scripts/component-readme.ts";
import { toId } from "storybook/internal/csf";

const STORIES = path.resolve(import.meta.dirname, "../../stories");

/** A component README imported as text, on any platform's path separator. */
const RAW_README =
  /[\\/]packages[\\/]([\w-]+)[\\/]src[\\/]([\w-]+)[\\/]README\.md\?raw$/;

/** The `title` in a stories file's meta, which is indented one level. */
const TITLE = /^ {2}title: "([^"]+)"/m;

/**
 * The id of a component's docs page, from its `/{package}/{component}` route,
 * or `undefined` when it has none. Storybook builds the id from the stories'
 * title, which is not always the component's directory name.
 */
export function docsPageId(route: string): string | undefined {
  const page = path.join(STORIES, route);
  if (!fs.existsSync(`${page}.mdx`)) return undefined;

  const title = TITLE.exec(fs.readFileSync(`${page}.stories.tsx`, "utf8"))?.[1];
  if (!title) throw new Error(`No title found in ${page}.stories.tsx`);
  return toId(title, "docs");
}

/**
 * Points each link to another component's README at that component's docs page.
 * A link to a component without a docs page is left as it is.
 */
export function linkReadmeToDocsPages(markdown: string, of: string) {
  return rewriteReadmeLinks(markdown, of, (route) => {
    const id = docsPageId(route);
    return id && `?path=/docs/${id}`;
  });
}

/**
 * Vite plugin that rewrites those links in every `README.md?raw` a docs page
 * imports, so the page can pass the text straight to Storybook's Markdown block.
 */
export function readmeLinks() {
  return {
    name: "uiid:readme-links",
    // Vite's own `?raw` loader would otherwise answer first.
    enforce: "pre" as const,
    load(this: { addWatchFile(file: string): void }, id: string) {
      const match = RAW_README.exec(id);
      if (!match) return undefined;

      // Vite watches a file itself only when no plugin loads it. Without this, an
      // edited README stays stale in `storybook dev` until it restarts.
      const file = id.replace(/\?raw$/, "");
      this.addWatchFile(file);
      const readme = fs.readFileSync(file, "utf8");
      const text = linkReadmeToDocsPages(readme, `${match[1]}/${match[2]}`);
      return {
        code: `export default ${JSON.stringify(text)}`,
        moduleType: "js" as const,
      };
    },
  };
}
