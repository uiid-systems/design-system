import { render } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";

import { Popover } from "./popover";

// The shared scrim, its transition and the popover tokens come from the
// global sheet.
import "@uiid/tokens/globals.css";

/* Runs in a real browser, which resolves the cascade and hit-tests a press.
   happy-dom does neither, so `popover.test.tsx` can only read the rules as
   text. */

/* Testing Library marks the page as an act() environment, which suits
   happy-dom. Here the events come from outside React, so act() never wraps
   them and React would warn on every one. */
beforeEach(() => {
  (
    globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = false;
});

const backdrop = () =>
  document.querySelector<HTMLElement>('[data-slot="popover-backdrop"]');

/** A token's value, as the browser resolves it on the page. */
const token = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/** The backdrop, once its fade-in has settled on `opacity`. */
const settledBackdrop = async (opacity: string) => {
  await expect
    .poll(() => {
      const element = backdrop();
      return element ? getComputedStyle(element).opacity : null;
    })
    .toBe(opacity);
  return backdrop()!;
};

describe("Popover backdrop in a browser", () => {
  it("dims the whole screen lightly behind a non-modal popover", async () => {
    render(
      <Popover trigger={<button>Open</button>} defaultOpen title="Filters">
        Content
      </Popover>,
    );

    const dim = await settledBackdrop("0.2");
    const style = getComputedStyle(dim);
    expect(style.position).toBe("fixed");
    expect(style.zIndex).toBe(token("--globals-z-index-backdrop"));
    expect(style.pointerEvents).toBe("none");

    const box = dim.getBoundingClientRect();
    expect(box.width).toBe(window.innerWidth);
    expect(box.height).toBeGreaterThanOrEqual(window.innerHeight);
  });

  it("lets a press outside a non-modal popover land on the page", async () => {
    const onClick = vi.fn();
    render(
      <>
        <Popover trigger={<button>Open</button>} defaultOpen title="Filters">
          Content
        </Popover>
        <button
          onClick={onClick}
          // Clear of the popup, wherever the positioner puts it.
          style={{ position: "fixed", right: 0, bottom: 0 }}
        >
          Outside
        </button>
      </>,
    );
    await settledBackdrop("0.2");

    const outside = document.querySelector<HTMLElement>("button:last-of-type")!;
    const box = outside.getBoundingClientRect();
    const hit = document.elementFromPoint(
      box.left + box.width / 2,
      box.top + box.height / 2,
    );
    expect(outside.contains(hit)).toBe(true);

    await userEvent.click(outside);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("dims as much as a Dialog behind a modal popover", async () => {
    render(
      <Popover trigger={<button>Open</button>} title="Filters" modal>
        Content
      </Popover>,
    );
    // Base UI blocks the page only for a popover a user opened.
    await userEvent.click(document.querySelector("button")!);

    const dim = await settledBackdrop("0.5");
    expect(getComputedStyle(dim).position).toBe("fixed");
    expect(getComputedStyle(dim).pointerEvents).toBe("none");
  });

  it("leaves a modal popover's trigger pressable", async () => {
    render(
      <Popover trigger={<button>Open</button>} title="Filters" modal>
        Content
      </Popover>,
    );
    const trigger = document.querySelector<HTMLElement>("button")!;
    await userEvent.click(trigger);
    await settledBackdrop("0.5");

    const box = trigger.getBoundingClientRect();
    const hit = document.elementFromPoint(
      box.left + box.width / 2,
      box.top + box.height / 2,
    );
    expect(trigger.contains(hit)).toBe(true);
  });
});
