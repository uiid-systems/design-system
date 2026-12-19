import { paletteColorStyles } from "@uiid/tokens";
import { cva } from "@uiid/utils";

import styles from "./status.module.css";

export const statusVariants = cva({
  variants: {
    size: {
      small: styles["size-small"],
      medium: styles["size-medium"],
    },
    inverted: { true: styles["toggle-inverted"] },
    pulse: { true: styles["toggle-pulse"] },
    color: paletteColorStyles,
  },
  defaultVariants: {
    size: "medium",
  },
});
