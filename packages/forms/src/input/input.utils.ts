import { isRenderable } from "@uiid/utils";
import type { AriaAttributes } from "react";

import type { InputWrapperProps } from "./input.types";

/**
 * Whether the control is disabled, natively or through `aria-disabled`. Either
 * one makes the wrapper's slots inert.
 */
export const isInputDisabled = (
  disabled: boolean | undefined,
  ariaDisabled: AriaAttributes["aria-disabled"],
) => Boolean(disabled) || ariaDisabled === true || ariaDisabled === "true";

/**
 * Whether an `InputWrapper` with these slots paints the surface itself. The
 * control it wraps reads the same answer to decide whether to drop its own
 * surface (`inner`), so the two never disagree about which element wears it.
 */
export const hasInputSlots = ({
  before,
  after,
}: Pick<InputWrapperProps, "before" | "after">) =>
  isRenderable(before) || isRenderable(after);
