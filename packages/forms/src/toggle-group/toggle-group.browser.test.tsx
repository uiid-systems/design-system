import "@uiid/tokens/globals.css";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

/* Resizable lives in @uiid/interactive, which @uiid/forms must not depend on.
   The test reaches its source by path, so it costs the package no dependency
   and ships nowhere: package builds leave tests out. */
import { Resizable } from "../../../interactive/src/resizable/resizable";
import { ResizablePanel } from "../../../interactive/src/resizable/subcomponents";
import { Toggle, ToggleGroup } from "./toggle-group";
import type { ToggleGroupProps } from "./toggle-group.types";

/* These run in a real browser, for what happy-dom cannot show: the width each
   toggle gets. The token sheet is imported above because the CSS module
   composes global classes from it, and nothing else loads it under test. */

/* Wider than its toggles, so one that stretches shows up in the widths. */
const Group = (props: Partial<ToggleGroupProps>) => (
  <ToggleGroup defaultValue={["a"]} style={{ width: 400 }} {...props}>
    <Toggle value="a">A</Toggle>
    <Toggle value="b">A longer label</Toggle>
    <Toggle value="icon" aria-label="Icon">
      <svg width="16" height="16" />
    </Toggle>
  </ToggleGroup>
);

const widths = (root: ParentNode) =>
  [...root.querySelectorAll("button")].map((button) =>
    Math.round(button.getBoundingClientRect().width),
  );

describe("ToggleGroup inside a vertical ancestor", () => {
  it("keeps a horizontal group's toggle widths in a vertical Resizable", () => {
    const alone = widths(render(<Group />).container);
    const nested = widths(
      render(
        <Resizable orientation="vertical" style={{ width: 600, height: 200 }}>
          <ResizablePanel>
            <Group />
          </ResizablePanel>
        </Resizable>,
      ).container,
    );

    expect(alone[0]).toBeLessThan(alone[1]);
    expect(nested).toEqual(alone);
  });

  /* Only the vertical rule sets `aspect-ratio`, so this fails if it stops
     matching. The width fails if it outranks the icon-only width. */
  it("still applies a vertical group's own rule, and keeps its icon-only toggles square", () => {
    const { container } = render(<Group orientation="vertical" />);
    const icon = container.querySelector("button:last-of-type")!;

    expect(getComputedStyle(icon).aspectRatio).toBe("1 / 1");
    expect(icon.getBoundingClientRect().width).toBeLessThan(60);
  });
});
