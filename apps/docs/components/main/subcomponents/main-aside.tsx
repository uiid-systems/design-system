import { Stack } from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";

import { MAIN_ASIDE_SPACING, MAIN_ASIDE_WIDTH } from "../main.constants";
import type { MainAsideProps } from "../main.types";

import styles from "../main.module.css";

/**
 * Sits beside the page, inside the scroll track. It stays in view while the
 * page scrolls, and scrolls on its own when it is taller than the track. Give
 * it an `aria-label` saying what it holds.
 */
export const MainAside = ({
  className,
  children,
  ...props
}: MainAsideProps) => {
  return (
    <Stack
      data-slot="main-aside"
      render={<aside />}
      className={cx(styles["main-aside"], className)}
      flex="none"
      w={MAIN_ASIDE_WIDTH}
      gap={MAIN_ASIDE_SPACING}
      p={MAIN_ASIDE_SPACING}
      maxh="full"
      {...props}
    >
      {children}
    </Stack>
  );
};
MainAside.displayName = "MainAside";
