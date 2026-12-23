import "@uiid/tokens/globals.css";
import { render } from "@testing-library/react";
import { Group } from "@uiid/layout";
import { beforeEach, describe, expect, it } from "vitest";

import { CollapsibleCard } from "../collapsible-card/collapsible-card";
import { Card } from "./card";

/* These run in a real browser, for what happy-dom cannot lay out: where the
   header's text ends against its action, and where its words break.

   The token sheet is imported above because component CSS modules compose
   global classes from it, and nothing else loads it under test. */

beforeEach(() => {
  (
    globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = false;
});

/* Subpixel layout and rounding. */
const TOLERANCE = 1;

const LONG_WORD = "Supercalifragilisticexpialidocious";

/* The text itself, which can run past the box of the element that holds it. */
const textRect = (element: Element) => {
  const range = document.createRange();
  range.selectNodeContents(element);
  return range.getBoundingClientRect();
};

const action = <div style={{ width: 100, height: 20 }}>Action</div>;

describe("Card header layout", () => {
  it.each([
    ["Card", Card],
    ["CollapsibleCard", CollapsibleCard],
  ])("keeps a long word in a %s title clear of the action", (_, Component) => {
    const { container } = render(
      <div style={{ width: 260 }}>
        <Component title={LONG_WORD} description={LONG_WORD} action={action} />
      </div>,
    );
    const slot = container
      .querySelector('[data-slot="card-action"]')!
      .getBoundingClientRect();

    expect(slot.width).toBeGreaterThanOrEqual(100 - TOLERANCE);
    for (const text of [
      container.querySelector("h3")!,
      container.querySelector('[data-slot="card-description"]')!,
    ]) {
      expect(textRect(text).right).toBeLessThanOrEqual(slot.left + TOLERANCE);
    }
  });

  it("keeps title words whole when cards share a row", () => {
    const { container } = render(
      <div style={{ width: 400 }}>
        <Group gap={4}>
          <Card title="Project" />
          <Card
            title="Sibling"
            description="A sibling with enough to say that the row runs out of room and both cards have to give up some of their width."
          />
        </Group>
      </div>,
    );
    const title = container.querySelector("h3")!;
    const lineHeight = parseFloat(getComputedStyle(title).lineHeight);

    expect(textRect(title).height).toBeLessThan(lineHeight * 1.5);
  });
});
