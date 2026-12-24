import "@uiid/tokens/globals.css";
import { render, screen } from "@testing-library/react";
// Types `cdp().send`, which the Playwright provider adds to vitest/browser.
import type {} from "@vitest/browser-playwright";
import { beforeEach, describe, expect, it } from "vitest";
import { cdp, server, userEvent } from "vitest/browser";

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

  /* Button sets `translate` while pressed. Any `translate` but `none` makes the
     trigger the containing block for its own `::after`, so under
     `clickableHeader` the hit area would shrink from the header back to the
     chevron mid-press, and a press on the title would be released off the
     trigger. Holding a press needs Chromium's DevTools protocol. */
  it.skipIf(server.browser !== "chromium")(
    "keeps the header's hit area while pressed on the title",
    async () => {
      render(
        <CollapsibleCard title="Details" clickableHeader>
          Body
        </CollapsibleCard>,
      );
      const { left, top, height } = title().getBoundingClientRect();
      const point = { x: left + 2, y: top + height / 2 };
      const mouse = (type: "mousePressed" | "mouseReleased") =>
        cdp().send("Input.dispatchMouseEvent", {
          type,
          ...point,
          button: "left",
          clickCount: 1,
        });

      await mouse("mousePressed");
      try {
        await expect.poll(() => trigger().matches(":active")).toBe(true);
        expect(getComputedStyle(trigger()).translate).toBe("none");
        expect(document.elementFromPoint(point.x, point.y)).toBe(trigger());
      } finally {
        await mouse("mouseReleased");
      }
      await expect
        .poll(() => trigger().getAttribute("aria-expanded"))
        .toBe("true");
    },
  );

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
