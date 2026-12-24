import { Stack } from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";

import { DETAILS_SPACING } from "@/constants";

import type { PageDetailsBodyProps } from "../page-details.types";

import styles from "../page-details.module.css";

/**
 * The scroll track: what the page says about itself scrolls here. When it
 * holds nothing to focus, give it `tabIndex={0}`, `role="group"` and an
 * `aria-label`, so the keyboard can scroll it. WebKit doesn't make a scroll
 * track focusable by itself.
 */
export const PageDetailsBody = ({
  className,
  children,
  ...props
}: PageDetailsBodyProps) => {
  return (
    <Stack
      data-slot="page-details-body"
      className={cx(styles["page-details-body"], className)}
      gap={DETAILS_SPACING}
      p={DETAILS_SPACING}
      {...props}
    >
      {children}
    </Stack>
  );
};
PageDetailsBody.displayName = "PageDetailsBody";
