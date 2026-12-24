import { Separator, type SeparatorProps } from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";

import styles from "./header-separator.module.css";

/**
 * The line between the project's links and the details toggle. A page with no
 * details panel has no toggle, and so no line.
 */
export const HeaderSeparator = ({ className, ...props }: SeparatorProps) => {
  return (
    <Separator
      data-slot="header-separator"
      shade="halftone"
      orientation="vertical"
      className={cx(styles["header-separator"], className)}
      {...props}
    />
  );
};
HeaderSeparator.displayName = "HeaderSeparator";
