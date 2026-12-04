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

  await waitFor(() => {
    expectInViewport(popup.getBoundingClientRect());

    const list = popup.querySelector<HTMLElement>('[role="listbox"]');
    expect(list).not.toBeNull();
    expect(["auto", "scroll"]).toContain(getComputedStyle(list!).overflowY);
    expect(list!.scrollHeight).toBeGreaterThan(list!.clientHeight);
    // The long row wraps instead of pushing the popup sideways. A pixel of
    // slack absorbs subpixel rounding.
    expect(list!.scrollWidth).toBeLessThanOrEqual(list!.clientWidth + 1);
  });
};

/**
 * Asserts a Select popup aligned with its trigger (Base UI's default, marked
 * `data-side="none"`) sits inside the viewport with the selected row inside
 * the popup's visible box, where Base UI scrolled it to meet the trigger.
 */
export const expectAlignedSelectionVisible = async (slot: string) => {
  const popup = await findPopup(slot);

  await waitFor(() => {
    expect(popup).toHaveAttribute("data-side", "none");

    const box = popup.getBoundingClientRect();
    expectInViewport(box);

    const selected = popup.querySelector<HTMLElement>(
      '[role="option"][aria-selected="true"]',
    );
    expect(selected).not.toBeNull();
    const row = selected!.getBoundingClientRect();
    expect(row.top).toBeGreaterThanOrEqual(box.top);
    expect(row.bottom).toBeLessThanOrEqual(box.bottom);
  });
};
