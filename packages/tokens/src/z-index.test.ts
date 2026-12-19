import { describe, expect, it } from "vitest";

// Generated from the token JSON before any test runs, so this reads the names
// and values that ship.
import globalsTokensCss from "./css/semantic/globals.tokens.css?raw";

const layers = Object.fromEntries(
  [...globalsTokensCss.matchAll(/--globals-z-index-([\w-]+):\s*(-?\d+);/g)].map(
    ([, name, value]) => [name, Number(value)],
  ),
);

/** The highest z-index a component gives its own content: Table's scroll shadow. */
const HIGHEST_IN_PAGE = 2;

describe("--globals-z-index-*", () => {
  it("keeps sticky chrome above in-page layers", () => {
    expect(layers.sticky).toBeGreaterThan(HIGHEST_IN_PAGE);
  });

  it("keeps sticky chrome below every popup layer", () => {
    const { sticky, ...popupLayers } = layers;
    expect(Object.keys(popupLayers)).toEqual(
      expect.arrayContaining(["backdrop", "popup", "toast"]),
    );
    expect(sticky).toBeLessThan(Math.min(...Object.values(popupLayers)));
  });
});
