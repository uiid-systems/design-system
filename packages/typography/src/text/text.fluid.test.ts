import { describe, expect, it } from "vitest";

import proseCss from "../prose/prose.module.css?raw";
import textCss from "./text.module.css?raw";

/**
 * The test DOM resolves no `clamp()` or `cqi`, so the stylesheet text is the
 * only place the fluid steps can be checked here. A step that loses its
 * maximum, or a formula that stops parsing, leaves `font-size` invalid, and
 * the heading silently takes its parent's size.
 */
const rule = (css: string, selector: string) => {
  const start = css.indexOf(`${selector} {`);
  return start < 0 ? "" : css.slice(start, css.indexOf("}", start));
};

/** The formula with its own variable names taken out, so Text's and Prose's can be compared. */
const formula = (css: string, prefix: string) =>
  [...css.matchAll(new RegExp(`--${prefix}-fluid-(?:min|size):[^;]+;`, "g"))]
    .map(([declaration]) =>
      declaration
        .replaceAll(`--${prefix}-fluid`, "--fluid")
        .replace(/\s+/g, " "),
    )
    .join("\n");

describe("Text's fluid steps", () => {
  it.each(["3", "4", "5", "6"])(
    "step %s names its token as the maximum",
    (step) => {
      const css = rule(textCss, `:where(.text)[data-ui-size="${step}"]`);
      expect(css).toContain(`--text-fluid-max: var(--text-${step}-font-size);`);
      expect(css).toContain("font-size: var(--text-fluid-size);");
    },
  );

  it.each(["-1", "0", "1", "2"])("step %s keeps one size", (step) => {
    const css = rule(textCss, `:where(.text)[data-ui-size="${step}"]`);
    expect(css).toContain(`font-size: var(--text-${step}-font-size);`);
    expect(css).not.toContain("fluid");
  });

  it("clamps between halfway to step 2 and the step's own token", () => {
    expect(formula(textCss, "text")).toBe(
      [
        "--fluid-min: calc((var(--fluid-max) + var(--text-2-font-size)) / 2);",
        "--fluid-size: clamp(var(--fluid-min), calc(var(--fluid-min) + (100cqi - 24rem) * 0.022), var(--fluid-max));",
      ].join("\n"),
    );
  });
});

describe("Prose's fluid headings", () => {
  it("use Text's formula", () => {
    expect(formula(proseCss, "prose")).toBe(formula(textCss, "text"));
  });

  it.each([
    ["h1", "5"],
    ["h2", "4"],
    ["h3", "3"],
  ])("%s takes step %s as its maximum", (heading, step) => {
    const css = rule(proseCss, `& > ${heading}`);
    expect(css).toContain(`--prose-fluid-max: var(--text-${step}-font-size);`);
    expect(css).toContain("font-size: var(--prose-fluid-size);");
  });
});
