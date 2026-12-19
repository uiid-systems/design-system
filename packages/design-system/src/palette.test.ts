import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";

import { PALETTE_HUES, paletteColorStyles } from "@uiid/design-system";
import { describe, expect, it } from "vitest";

/**
 * An app installs only this package, so a hue has to reach its own elements
 * through this package's JS and stylesheet together. `palette.test.ts` in
 * tokens checks the palette itself; this checks that both halves are served.
 */

/** The nine names the tokens README tells an app it can read. */
const CONTRACT = [
  "--palette-fill",
  "--palette-fill-hover",
  "--palette-on-fill",
  "--palette-on-tint",
  "--palette-on-tint-muted",
  "--palette-text",
  "--palette-tint",
  "--palette-tint-border",
  "--palette-tint-hover",
];

const require = createRequire(import.meta.url);

/**
 * A stylesheet with its relative and token `@import`s inlined. The component
 * sheets are build output, which tests run without, so they are skipped.
 *
 * Read from disk rather than with `?inline`: Vitest caches that transform
 * without tracking the imported files, so an edit to `palette.css` would be
 * tested against its old contents.
 */
const readStylesheet = (path: string): string =>
  readFileSync(path, "utf8").replace(
    /@import "([^"]+)";/g,
    (_, specifier: string) => {
      if (specifier.startsWith("."))
        return readStylesheet(resolve(dirname(path), specifier));
      if (specifier.startsWith("@uiid/tokens/"))
        return readStylesheet(require.resolve(specifier));
      return "";
    },
  );

const rules = [
  ...readStylesheet(`${import.meta.dirname}/globals.css`)
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .matchAll(/([^{};]+)\{([^{}]*)\}/g),
].map(([, selector, body]) => ({
  selectors: selector.split(",").map((part) => part.trim()),
  body,
}));

/** Every `--palette-*` name and value the stylesheet gives a class. */
const published = (className: string) =>
  Object.fromEntries(
    rules
      .filter(({ selectors }) => selectors.includes(`.${className}`))
      .flatMap(({ body }) => [
        ...body.matchAll(/(--palette-[a-z-]+)\s*:\s*([^;]+)/g),
      ])
      .map(([, name, value]) => [name, value]),
  );

describe("applying a palette hue from @uiid/design-system", () => {
  // Written out because apps may type these names by hand: a rename or a
  // hashed class is a breaking change.
  it("serves the hue map with stable, global class names", () => {
    expect(paletteColorStyles).toEqual({
      red: "palette-red",
      orange: "palette-orange",
      yellow: "palette-yellow",
      green: "palette-green",
      blue: "palette-blue",
      indigo: "palette-indigo",
      purple: "palette-purple",
      neutral: "palette-neutral",
    });
  });

  it.each(PALETTE_HUES)(
    "publishes every --palette-* name for %s in globals.css",
    (hue) => {
      const names = published(paletteColorStyles[hue]);
      expect(Object.keys(names).sort()).toEqual(CONTRACT);
    },
  );

  it.each(PALETTE_HUES)("gives %s a light and a dark value", (hue) => {
    // tint-hover is mixed from --palette-tint, so it follows the scheme too.
    const { "--palette-tint-hover": hover, ...authored } = published(
      paletteColorStyles[hue],
    );
    expect(hover).toContain("var(--palette-tint)");
    for (const value of Object.values(authored)) {
      expect(value).toMatch(/^light-dark\(/);
    }
  });
});
