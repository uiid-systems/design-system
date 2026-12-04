import { expect, waitFor } from "storybook/test";

/** A hundred rows, the last with one unbroken run of text no row could fit. */
export const LONG_LIST_ITEMS = [
  ...Array.from({ length: 99 }, (_, i) => `Option ${i + 1}`),
  `Option 100 ${"with-a-label-far-too-long-to-fit-on-one-line-".repeat(4)}end`,
];

/**
 * Asserts the open picker popup with `slot` sits inside the viewport and that
 * its listbox, not the page, scrolls the rows it cannot show. The popup is
 * portalled, so it is found on the document rather than the canvas.
 */
export const expectPopupWithinViewport = async (slot: string) => {
  const popup = await waitFor(() => {
    const element = document.querySelector<HTMLElement>(
      `[data-slot="${slot}"]`,
    );
    expect(element).not.toBeNull();
    return element!;
  });

  // Wait out the open transition, which scales the popup.
  await waitFor(() => expect(popup).not.toHaveAttribute("data-starting-style"));
  await waitFor(() => expect(popup.getAnimations()).toHaveLength(0));

  const box = popup.getBoundingClientRect();
  await expect(box.top).toBeGreaterThanOrEqual(0);
  await expect(box.left).toBeGreaterThanOrEqual(0);
  await expect(box.bottom).toBeLessThanOrEqual(window.innerHeight);
  await expect(box.right).toBeLessThanOrEqual(window.innerWidth);

  const list = popup.querySelector<HTMLElement>('[role="listbox"]');
  await expect(list).not.toBeNull();
  await expect(["auto", "scroll"]).toContain(getComputedStyle(list!).overflowY);
  await expect(list!.scrollHeight).toBeGreaterThan(list!.clientHeight);
  // The long row wraps instead of pushing the popup sideways.
  await expect(list!.scrollWidth).toBeLessThanOrEqual(list!.clientWidth);
};
