import "@uiid/tokens/globals.css";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";

import { CollapsibleCard } from "./collapsible-card";

/* These run in a real browser: the chevron's click area is drawn in CSS, so
   happy-dom cannot show what a press beside it lands on.

   The token sheet is imported above because component CSS modules compose
   global classes from it, and nothing else loads it under test. */

beforeEach(() => {
  (
    globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = false;
});

const trigger = () => screen.getByRole("button", { name: "Details" });
const title = () => screen.getByRole("heading", { name: "Details" });

describe("CollapsibleCard click area", () => {
  it("covers the halo around the chevron, and stops short of the title", () => {
    render(<CollapsibleCard title="Details">Body</CollapsibleCard>);
    const { left, right, top, height } = trigger().getBoundingClientRect();
    const middle = top + height / 2;

    expect(document.elementFromPoint(left - 2, middle)).toBe(trigger());
    expect(document.elementFromPoint(right + 2, middle)).toBe(trigger());

    const text = title().getBoundingClientRect();
    expect(document.elementFromPoint(text.left + 2, middle)).toBe(title());
  });

  it("opens from a press on the chevron's very edge", async () => {
    render(<CollapsibleCard title="Details">Body</CollapsibleCard>);
    const { height } = trigger().getBoundingClientRect();

    await userEvent.click(trigger(), { position: { x: 1, y: height / 2 } });
    await expect
      .poll(() => trigger().getAttribute("aria-expanded"))
      .toBe("true");
  });

  /* Button drops while pressed. A press on the top edge would then be released
     above the trigger and never click, so the card cancels the drop. */
  it("opens from a press on the chevron's top edge", async () => {
    render(<CollapsibleCard title="Details">Body</CollapsibleCard>);
    const { width } = trigger().getBoundingClientRect();

    await userEvent.click(trigger(), { position: { x: width / 2, y: 0.5 } });
    await expect
      .poll(() => trigger().getAttribute("aria-expanded"))
      .toBe("true");
  });

  it("covers the title with clickableHeader", () => {
    render(
      <CollapsibleCard title="Details" clickableHeader>
        Body
      </CollapsibleCard>,
    );
    const { left, top, height } = title().getBoundingClientRect();

    expect(document.elementFromPoint(left + 2, top + height / 2)).toBe(
      trigger(),
    );
  });
});
