// @vitest-environment node
// Reads files and shells out; needs no DOM.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { afterAll, describe, expect, it } from "vitest";

import pkg from "../package.json" with { type: "json" };

const ROOT = path.resolve(import.meta.dirname, "../../..");
const SCRIPT = path.join(
  ROOT,
  "packages/config/scripts/emit-component-docs.ts",
);

const temp: string[] = [];
afterAll(() => {
  for (const dir of temp) fs.rmSync(dir, { recursive: true, force: true });
});

/** Runs the script into a new folder and returns it. */
const emit = (...args: string[]) => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), "uiid-docs-"));
  temp.push(out);
  execFileSync("node", [SCRIPT, "--out", out, ...args], { stdio: "pipe" });
  return out;
};

const components = fs
  .globSync("*/src/*/README.md", { cwd: path.join(ROOT, "packages") })
  .map((file) => {
    const [name, , component] = file.split(path.sep);
    return `${name}/${component}.md`;
  })
  .sort();

/** Every link to a markdown file in `file`, resolved against its own folder. */
const markdownLinks = (out: string, file: string) =>
  [
    ...fs
      .readFileSync(path.join(out, file), "utf8")
      .matchAll(/\]\(([^)\s#]+\.md)(?:#[^)\s]*)?\)/g),
  ].map(([, href]) =>
    href.startsWith("/") ? href.slice(1) : path.join(path.dirname(file), href),
  );

// These pin the manifest. They do not pack the package: run
// `pnpm pack --dry-run` in packages/design-system to see the real file list.
describe("@uiid/design-system docs", () => {
  it("ships the generated markdown docs", () => {
    expect(pkg.files).toContain("docs");
  });

  it("writes them when the package builds, with links that work inside the folder", () => {
    expect(pkg.scripts.build).toContain(
      "emit-component-docs.ts --out docs --links relative",
    );
  });
});

describe("emit-component-docs, as the package runs it", () => {
  const out = emit("--links", "relative");
  const pages = fs.globSync("**/*.md", { cwd: out }).sort();

  it("writes one page a component, and no single-file copy", () => {
    expect(pages).toEqual(components);
    expect(fs.existsSync(path.join(out, "llms-full.txt"))).toBe(false);
  });

  it("lists every page in llms.txt, and names the stylesheet", () => {
    expect(markdownLinks(out, "llms.txt").sort()).toEqual(components);
    expect(fs.readFileSync(path.join(out, "llms.txt"), "utf8")).toContain(
      "@uiid/design-system/globals.css",
    );
  });

  it("links only to pages that are in the folder", () => {
    for (const page of pages) {
      for (const link of markdownLinks(out, page)) {
        expect(pages, `${link} in ${page}`).toContain(link);
      }
    }
  });

  it("leaves no example marker in a page", () => {
    // The Markdown page shows one in a code sample; none is left on a line of its own.
    for (const page of pages) {
      expect(fs.readFileSync(path.join(out, page), "utf8")).not.toMatch(
        /^<!--\s*example:.*-->$/m,
      );
    }
  });
});

describe("emit-component-docs, as the docs site runs it", () => {
  const home = path.join(ROOT, "apps/docs/content/home.md");
  const out = emit("--home", home, "--full");
  const pages = fs.globSync("**/*.md", { cwd: out }).sort();

  it("adds the getting-started page and the single-file copy", () => {
    expect(pages).toEqual([...components, "getting-started.md"].sort());
    expect(fs.existsSync(path.join(out, "llms-full.txt"))).toBe(true);
  });

  it("links from the site's root, only to pages it wrote", () => {
    for (const page of ["llms.txt", ...pages]) {
      for (const link of markdownLinks(out, page)) {
        expect(pages, `${link} in ${page}`).toContain(link);
      }
    }
  });

  it("removes a page that no longer exists, and nothing it did not write", () => {
    fs.writeFileSync(path.join(out, "buttons/gone.md"), "old");
    fs.writeFileSync(path.join(out, "robots.txt"), "keep");
    execFileSync("node", [SCRIPT, "--out", out, "--home", home, "--full"], {
      stdio: "pipe",
    });
    expect(fs.existsSync(path.join(out, "buttons/gone.md"))).toBe(false);
    expect(fs.existsSync(path.join(out, "robots.txt"))).toBe(true);
  });
});
