import { expect, userEvent } from "storybook/test";

/** Two frames, so the browser has rendered and run its focus fixup. */
const nextFrames = () =>
  new Promise<void>((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
  );

/**
 * Presses the `after` slot's button from the keyboard, which marks the control
 * `aria-disabled` and so makes the slots inert, then checks that focus landed
 * on the control rather than falling to the body. happy-dom applies no focus
 * fixup, so only a real browser proves this.
 */
export const expectSlotFocusKeptOnAriaDisabled = async (
  canvasElement: HTMLElement,
) => {
  const control = canvasElement.querySelector<HTMLElement>(
    "[aria-label='Message']",
  )!;
  const slot = canvasElement.querySelector<HTMLElement>(
    "[data-slot='input-after']",
  )!;
  const button = slot.querySelector<HTMLElement>("button")!;

  button.focus();
  await expect(button).toHaveFocus();
  await userEvent.keyboard("{Enter}");

  await expect(control).toHaveAttribute("aria-disabled", "true");
  await expect(slot).toHaveAttribute("inert");
  await nextFrames();
  await expect(control).toHaveFocus();
};
