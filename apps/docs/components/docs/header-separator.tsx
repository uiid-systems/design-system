import { Separator, type SeparatorProps } from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";

import styles from "./header-separator.module.css";

export type HeaderSeparatorProps = SeparatorProps & {
  /** For the line before the details toggle: a page with no details panel has no toggle, and so no line. */
  beforeDetails?: boolean;
};

/** A short line between two clusters of controls in the header. */
export const HeaderSeparator = ({
  beforeDetails,
  className,
  ...props
}: HeaderSeparatorProps) => {
  return (
    <Separator
      data-slot="header-separator"
      shade="halftone"
      orientation="vertical"
      className={cx(
        styles["header-separator"],
        beforeDetails && styles["before-details"],
        className,
      )}
      {...props}
    />
  );
};
HeaderSeparator.displayName = "HeaderSeparator";
