import { afterEach, describe, expect, it } from "vitest";

import {
  cutoutClipPath,
  cutoutCorners,
  resolveCutoutTargets,
} from "./backdrop-cutout";

const OUTER = "M-99999 -99999H99999V99999H-99999Z";

afterEach(() => {
  document.body.innerHTML = "";
});

describe("resolveCutoutTargets", () => {
  const add = (attributes = "") => {
    const element = document.createElement("div");
    if (attributes) element.setAttribute(attributes, "");
    document.body.append(element);
    return element;
  };

  it("takes an element, a ref and every match of a selector", () => {
    const element = add();
    const viaRef = add();
    const first = add("data-tour");
    const second = add("data-tour");

    expect(
      resolveCutoutTargets([element, { current: viaRef }, "[data-tour]"]),
    ).toEqual([element, viaRef, first, second]);
  });

  it("takes a single target without a list", () => {
    const element = add();
    expect(resolveCutoutTargets(element)).toEqual([element]);
    expect(resolveCutoutTargets({ current: element })).toEqual([element]);
  });

  it("skips empty targets and a ref that has not attached", () => {
    expect(
      resolveCutoutTargets([null, undefined, "", { current: null }]),
    ).toEqual([]);
    expect(resolveCutoutTargets(undefined)).toEqual([]);
  });

  it("lists an element named twice once", () => {
    const element = add("data-tour");
    expect(resolveCutoutTargets([element, "[data-tour]"])).toEqual([element]);
  });

  it("throws on a selector that is not valid CSS", () => {
    expect(() => resolveCutoutTargets("[")).toThrow();
  });
});

describe("cutoutCorners", () => {
  it("reads px radii, one per corner", () => {
    expect(cutoutCorners(["8px", "0px", "4px", "2px"], 100, 50)).toEqual([
      [8, 8],
      [0, 0],
      [4, 4],
      [2, 2],
    ]);
  });

  it("reads an elliptical corner", () => {
    expect(cutoutCorners(["8px 4px", "0px", "0px", "0px"], 100, 50)[0]).toEqual(
      [8, 4],
    );
  });

  it("takes a percentage of the width and of the height", () => {
    expect(cutoutCorners(["50%", "50%", "50%", "50%"], 100, 40)).toEqual([
      [50, 20],
      [50, 20],
      [50, 20],
      [50, 20],
    ]);
  });

  /* A pill: `border-radius: 9999px` paints as half the shorter side. */
  it("scales overlapping radii down together, as CSS does", () => {
    const pill = "9999px";
    expect(cutoutCorners([pill, pill, pill, pill], 100, 40)).toEqual([
      [20, 20],
      [20, 20],
      [20, 20],
      [20, 20],
    ]);
  });

  it("treats a value it cannot read as square", () => {
    expect(cutoutCorners(["", "auto", "-4px", "0px"], 100, 50)).toEqual([
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
    ]);
  });
});

describe("cutoutClipPath", () => {
  it("is undefined with nothing to cut", () => {
    expect(cutoutClipPath([])).toBeUndefined();
  });

  it("skips a box with no area, such as a hidden element's", () => {
    expect(
      cutoutClipPath([{ x: 10, y: 10, width: 0, height: 0 }]),
    ).toBeUndefined();
  });

  it("cuts a square hole out of an outer box past the screen", () => {
    expect(cutoutClipPath([{ x: 10, y: 20, width: 100, height: 50 }])).toBe(
      `path(evenodd, "${OUTER}M10 20H110L110 20V70L110 70H10L10 70V20L10 20Z")`,
    );
  });

  it("rounds a hole's corners", () => {
    expect(
      cutoutClipPath([
        {
          x: 0,
          y: 0,
          width: 100,
          height: 50,
          corners: [
            [8, 8],
            [8, 8],
            [8, 8],
            [8, 8],
          ],
        },
      ]),
    ).toBe(
      `path(evenodd, "${OUTER}M8 0H92A8 8 0 0 1 100 8V42A8 8 0 0 1 92 50H8A8 8 0 0 1 0 42V8A8 8 0 0 1 8 0Z")`,
    );
  });

  it("cuts one hole per box", () => {
    const path = cutoutClipPath([
      { x: 0, y: 0, width: 10, height: 10 },
      { x: 50, y: 50, width: 10, height: 10 },
    ]);
    expect(path?.match(/M/g)).toHaveLength(3);
  });

  /* Even-odd would dim a hole inside a hole again. */
  it("drops a box that sits inside another", () => {
    const outer = { x: 0, y: 0, width: 100, height: 100 };
    const inner = { x: 10, y: 10, width: 20, height: 20 };
    expect(cutoutClipPath([inner, outer])).toBe(cutoutClipPath([outer]));
  });

  it("keeps one of two boxes that match exactly", () => {
    const box = { x: 0, y: 0, width: 100, height: 100 };
    expect(cutoutClipPath([box, { ...box }])).toBe(cutoutClipPath([box]));
  });

  it("rounds coordinates to two places", () => {
    expect(
      cutoutClipPath([{ x: 0.123456, y: 0, width: 10, height: 10 }]),
    ).toContain("M0.12 0H10.12");
  });
});
