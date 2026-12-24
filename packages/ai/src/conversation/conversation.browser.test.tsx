import { render } from "@testing-library/react";
// Types `cdp().send`, which the Playwright provider adds to vitest/browser.
import type {} from "@vitest/browser-playwright";
import { describe, expect, it } from "vitest";
import { cdp, page, server } from "vitest/browser";

import { Conversation } from "./conversation";
import { ConversationContent, ConversationScrollButton } from "./subcomponents";

const PARAGRAPHS = Array.from({ length: 60 }, (_, i) => `message ${i}`);

/* No global token sheet: this package does not depend on @uiid/tokens, and
   Button's own module imports the press offset this test relies on.

   Runs in a real browser, which resolves the cascade and layout happy-dom
   cannot. Holding a press needs Chromium's DevTools protocol, so other
   browsers skip this. */
describe.skipIf(server.browser !== "chromium")(
  "ConversationScrollButton while pressed",
  () => {
    const mouse = async (
      el: HTMLElement,
      type: "mousePressed" | "mouseReleased",
    ) => {
      const rect = el.getBoundingClientRect();
      await cdp().send("Input.dispatchMouseEvent", {
        type,
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        button: "left",
        clickCount: 1,
      });
    };

    const twoFrames = () =>
      new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      });

    const centerOffset = (button: HTMLElement, root: HTMLElement) => {
      const b = button.getBoundingClientRect();
      const r = root.getBoundingClientRect();
      return b.left + b.width / 2 - (r.left + r.width / 2);
    };

    it("stays centered, since Button's press offset replaces any `translate` set on it", async () => {
      const { container } = render(
        <Conversation>
          <ConversationContent>
            {PARAGRAPHS.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </ConversationContent>
          <ConversationScrollButton />
        </Conversation>,
      );
      const root = container.querySelector<HTMLElement>(
        '[data-slot="conversation"]',
      )!;
      root.style.height = "200px";
      root.style.width = "400px";
      const viewport = root.querySelector<HTMLElement>(
        '[data-slot="conversation-viewport"]',
      )!;

      /* Sizing the root makes the content overflow, and the hook's resize
         observer then jumps to the bottom. Scrolling up only after that jump's
         scroll event has run is what releases the pin and shows the button. */
      await expect.poll(() => viewport.scrollTop).toBeGreaterThan(0);
      await expect
        .poll(() => viewport.scrollTop + viewport.clientHeight)
        .toBeGreaterThanOrEqual(viewport.scrollHeight - 1);
      await twoFrames();
      viewport.scrollTo({ top: 0, behavior: "instant" });

      const locator = page.getByRole("button", { name: "Scroll to bottom" });
      await expect.element(locator).toBeInTheDocument();
      const button = locator.element() as HTMLElement;
      expect(Math.abs(centerOffset(button, root))).toBeLessThanOrEqual(1);

      await mouse(button, "mousePressed");
      try {
        /* Waits for the settled offset, so the centering check runs after any
           transition, and pins the drop's direction and size. */
        await expect
          .poll(() => getComputedStyle(button).translate)
          .toBe("0px 1px");
        expect(button.matches(":active")).toBe(true);
        expect(Math.abs(centerOffset(button, root))).toBeLessThanOrEqual(1);
      } finally {
        await mouse(button, "mouseReleased");
      }
    });
  },
);
