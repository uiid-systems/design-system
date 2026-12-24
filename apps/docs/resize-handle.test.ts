import { afterEach, describe, expect, it, vi } from "vitest";

import type { ResizableWidth } from "./components/resize-handle/resize-handle.types";
import {
  dragTarget,
  keyTarget,
  moveEdge,
  savedWidth,
  startDrag,
  toWidth,
  widthScript,
} from "./components/resize-handle/resize-handle.utils";

const WIDTH: ResizableWidth = {
  variable: "--test-width",
  defaultVariable: "--test-width-default",
  storageKey: "test-width",
  default: 16,
  min: 12,
  max: 24,
};

/** 16px to the rem. */
const REM = 16;

afterEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute("style");
});

describe("toWidth", () => {
  it("keeps a width within the limits, to two decimals", () => {
    expect(toWidth(WIDTH, 5)).toBe(12);
    expect(toWidth(WIDTH, 40)).toBe(24);
    expect(toWidth(WIDTH, 15.126)).toBe(15.13);
  });
});

describe("moveEdge", () => {
  it("widens a panel when its end edge moves right, and narrows one whose start edge does", () => {
    expect(moveEdge("end", 16, 2)).toBe(18);
    expect(moveEdge("start", 16, 2)).toBe(14);
  });
});

describe("dragTarget", () => {
  const press = { x: 100, width: 16, chosen: 16 };

  it("follows the pointer in rem, in the edge's direction", () => {
    expect(dragTarget("end", WIDTH, press, 100 + 2 * REM, REM)).toBe(18);
    expect(dragTarget("start", WIDTH, press, 100 + 2 * REM, REM)).toBe(14);
  });

  it("stops at the limits", () => {
    expect(dragTarget("end", WIDTH, press, 2000, REM)).toBe(24);
    expect(dragTarget("end", WIDTH, press, -2000, REM)).toBe(12);
  });

  it("does not lower a chosen width the window is holding back, unless the drag narrows", () => {
    const held = { x: 100, width: 14, chosen: 20 };
    expect(dragTarget("end", WIDTH, held, 100 + REM, REM)).toBe(20);
    expect(dragTarget("end", WIDTH, held, 100 - REM, REM)).toBe(13);
  });
});

describe("startDrag", () => {
  const press = { x: 100, width: 16, chosen: 16 };
  const effects = () => ({
    apply: vi.fn(),
    read: vi.fn(() => 18),
    finish: vi.fn(),
  });

  it("treats a press that barely moves as a click: nothing applied or saved", () => {
    const fx = effects();
    const drag = startDrag("end", WIDTH, press, fx);
    drag.move(102, REM);
    drag.end();

    expect(drag.hasMoved()).toBe(false);
    expect(fx.apply).not.toHaveBeenCalled();
    expect(fx.finish).not.toHaveBeenCalled();
    expect(localStorage.getItem(WIDTH.storageKey)).toBeNull();
  });

  it("applies each move past the threshold, and saves once at the end", () => {
    const fx = effects();
    const drag = startDrag("end", WIDTH, press, fx);
    drag.move(100 + 2 * REM, REM);
    drag.move(101, REM);
    expect(fx.apply).toHaveBeenNthCalledWith(1, 18);
    expect(fx.apply).toHaveBeenCalledTimes(2);

    drag.end();
    drag.end();
    drag.move(400, REM);

    expect(drag.hasMoved()).toBe(true);
    expect(fx.finish).toHaveBeenCalledTimes(1);
    expect(fx.apply).toHaveBeenCalledTimes(2);
    expect(localStorage.getItem(WIDTH.storageKey)).toBe("18");
  });
});

describe("keyTarget", () => {
  const current = { width: 16, chosen: 16 };

  it("steps with the arrow keys, in the edge's direction", () => {
    expect(keyTarget("ArrowRight", "end", WIDTH, current)).toBe(17);
    expect(keyTarget("ArrowLeft", "end", WIDTH, current)).toBe(15);
    expect(keyTarget("ArrowRight", "start", WIDTH, current)).toBe(15);
    expect(keyTarget("ArrowLeft", "start", WIDTH, current)).toBe(17);
  });

  it("goes to the limits with Home and End, and ignores other keys", () => {
    expect(keyTarget("Home", "end", WIDTH, current)).toBe(12);
    expect(keyTarget("End", "end", WIDTH, current)).toBe(24);
    expect(keyTarget("a", "end", WIDTH, current)).toBeNull();
  });
});

describe("savedWidth and widthScript", () => {
  it("reads a saved width within the limits, and nothing from junk", () => {
    localStorage.setItem(WIDTH.storageKey, "18.5");
    expect(savedWidth(WIDTH)).toBe(18.5);

    localStorage.setItem(WIDTH.storageKey, "junk");
    expect(savedWidth(WIDTH)).toBeNull();

    localStorage.removeItem(WIDTH.storageKey);
    expect(savedWidth(WIDTH)).toBeNull();
  });

  it("reads nothing when storage is blocked", () => {
    const blocked = vi
      .spyOn(Storage.prototype, "getItem")
      .mockImplementation(() => {
        throw new Error("blocked");
      });
    expect(savedWidth(WIDTH)).toBeNull();
    blocked.mockRestore();
  });

  it.each(["18.5", "5", "40", "junk", "0", null])(
    "the script before paint sets the same width as savedWidth, for a saved %s",
    (saved) => {
      if (saved !== null) localStorage.setItem(WIDTH.storageKey, saved);

      new Function(widthScript([WIDTH]))();

      const { style } = document.documentElement;
      const expected = savedWidth(WIDTH);
      expect(style.getPropertyValue(WIDTH.variable)).toBe(
        expected === null ? "" : `${expected}rem`,
      );
      expect(style.getPropertyValue(WIDTH.defaultVariable!)).toBe("16rem");
    },
  );
});
