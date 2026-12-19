import { describe, expect, it } from "vitest";

import compositionsCss from "@uiid/tokens/compositions.css?raw";
import formsTokensCss from "@uiid/tokens/semantic/forms.tokens.css?raw";

const modules = import.meta.glob<string>("../**/*.module.css", {
  query: "?raw",
  import: "default",
  eager: true,
});

const RING = "var(--forms-focus-color, var(--globals-outline-color))";

/* The test DOM resolves no nested var(), so the rings are read from the stylesheets. */
describe("--forms-focus-color", () => {
  it("is unset at :root, so a ring follows a local --globals-outline-color", () => {
    expect(formsTokensCss).toMatch(/--forms-focus-color: initial;/);
  });

  it("colours the shared control surface's ring", () => {
    const rule = /\.composes-field-surface \{[^}]*?&/.exec(
      compositionsCss,
    )?.[0];
    expect(rule).toContain(`outline: var(--globals-outline-width) ${RING};`);
  });

  it("colours every ring a form control draws itself", () => {
    const withRing = Object.entries(modules).filter(([, css]) =>
      css.includes("--globals-outline-color"),
    );
    expect(withRing.length).toBeGreaterThan(0);
    for (const [path, css] of withRing) {
      expect(css.replaceAll(RING, ""), path).not.toContain(
        "--globals-outline-color",
      );
    }
  });
});
