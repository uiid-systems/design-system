// @vitest-environment node
// Reads the manifest; needs no DOM.
import { describe, expect, it } from "vitest";

import pkg from "../package.json" with { type: "json" };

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
