import { expect, waitFor } from "storybook/test";

/**
 * A hundred rows, the last with one run of text that has no break point and is
 * far wider than any viewport, so only `overflow-wrap` can wrap it.
 */
export const LONG_LIST_ITEMS = [
  ...Array.from({ length: 99 }, (_, i) => `Option ${i + 1}`),
  `Option 100 ${"x".repeat(120)}`,
];

/** Finds the open picker popup with `slot`. It is portalled, so the lookup is on the document rather than the canvas. */
const findPopup = (slot: string) =>
  waitFor(() => {
    const element = document.querySelector<HTMLElement>(
      `[data-slot="${slot}"]`,
    );
    expect(element).not.toBeNull();
    return element!;
  });

/**
 * Waits out the open transition. The popup scales in, and
 * `getBoundingClientRect` reports the scaled box until it lands.
 */
const settle = async (popup: HTMLElement) => {
  await waitFor(() => expect(popup).not.toHaveAttribute("data-starting-style"));
  await Promise.all(
    popup.getAnimations().map((animation) => animation.finished),
  );
};

/** Throws unless `inner` lies inside `outer`, vertically. */
const expectWithinBlock = (inner: DOMRect, outer: DOMRect) => {
  expect(inner.top).toBeGreaterThanOrEqual(outer.top);
  expect(inner.bottom).toBeLessThanOrEqual(outer.bottom);
};

/** Throws unless `box` lies inside the viewport. */
const expectInViewport = (box: DOMRect) => {
  expect(box.top).toBeGreaterThanOrEqual(0);
  expect(box.left).toBeGreaterThanOrEqual(0);
  expect(box.bottom).toBeLessThanOrEqual(window.innerHeight);
  expect(box.right).toBeLessThanOrEqual(window.innerWidth);
};

/**
 * Asserts the open picker popup with `slot` sits inside the viewport and that
 * its listbox, not the page, scrolls the rows it cannot show. The checks retry
 * until positioning settles: with `defaultOpen` the popup can be measured
 * before Base UI has published `--available-*`.
 */
export const expectPopupWithinViewport = async (slot: string) => {
  const popup = await findPopup(slot);
  await settle(popup);

  const list = await waitFor(() => {
    expectInViewport(popup.getBoundingClientRect());

    const listbox = popup.querySelector<HTMLElement>('[role="listbox"]');
    expect(listbox).not.toBeNull();
    expect(["auto", "scroll"]).toContain(getComputedStyle(listbox!).overflowY);
    expect(listbox!.scrollHeight).toBeGreaterThan(listbox!.clientHeight);
    // The long row wraps instead of pushing the popup sideways. A pixel of
    // slack absorbs subpixel rounding.
    expect(listbox!.scrollWidth).toBeLessThanOrEqual(listbox!.clientWidth + 1);
    return listbox!;
  });

  // Scrolled to the end, the last row comes into the popup's box.
  list.scrollTop = list.scrollHeight;
  await waitFor(() => {
    const options = list.querySelectorAll<HTMLElement>('[role="option"]');
    const last = options[options.length - 1];
    expect(last).toBeDefined();
    expectWithinBlock(
      last.getBoundingClientRect(),
      popup.getBoundingClientRect(),
    );
  });
};

/**
 * Asserts a Select popup aligned with its trigger (Base UI's default, marked
 * `data-side="none"`) keeps the height Base UI gives it rather than the
 * `--available-height` cap, which there is only the room on one side of the
 * trigger. Also asserts the popup sits inside the viewport, the selected row is
 * in view inside it, and that row's text shares the trigger value's vertical
 * center. Two pixels of slack cover Base UI snapping the scroll offset to whole
 * pixels after it measures. The left edges are not compared: a popup wider than
 * the room left of the trigger is clamped inside the viewport, so the text can
 * sit to the right of the value.
 */
export const expectAlignedSelectionVisible = async (slot: string) => {
  const popup = await findPopup(slot);
  await settle(popup);

  await waitFor(() => {
    expect(popup).toHaveAttribute("data-side", "none");

    const box = popup.getBoundingClientRect();
    expectInViewport(box);

    const style = getComputedStyle(popup);
    expect(style.maxHeight).toBe("none");
    const available = parseFloat(style.getPropertyValue("--available-height"));
    expect(box.height).toBeGreaterThan(available);

    const selected = popup.querySelector<HTMLElement>(
      '[role="option"][aria-selected="true"]',
    );
    expect(selected).not.toBeNull();
    expectWithinBlock(selected!.getBoundingClientRect(), box);

    const text = selected!.querySelector<HTMLElement>(
      '[data-slot="select-item-text"]',
    );
    const value = document.querySelector<HTMLElement>(
      '[data-slot="select-value"]',
    );
    expect(text).not.toBeNull();
    expect(value).not.toBeNull();
    const textBox = text!.getBoundingClientRect();
    const valueBox = value!.getBoundingClientRect();
    const center = (rect: DOMRect) => rect.top + rect.height / 2;
    expect(Math.abs(center(textBox) - center(valueBox))).toBeLessThanOrEqual(2);
  });
};
