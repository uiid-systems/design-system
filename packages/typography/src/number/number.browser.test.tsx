import "@uiid/tokens/globals.css";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Number } from "./number";

/* These run in a real browser: the cascade between NumberFlow's shadow styles
   and Text's size rules decides the height, and happy-dom computes neither. */
describe("Number line height", () => {
  it.each([undefined, 0, 1, 4] as const)(
    "matches the font size at size %s",
    (size) => {
      const { container } = render(<Number value={1234} size={size} />);
      const el = container.querySelector("number-flow-react")!;
      const { fontSize, lineHeight } = getComputedStyle(el);

      expect(parseFloat(lineHeight)).toBeCloseTo(parseFloat(fontSize), 1);
    },
  );
});
