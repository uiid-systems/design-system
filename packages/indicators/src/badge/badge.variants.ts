import { paletteVariantStyles } from "@uiid/tokens";
import { cva, cx } from "@uiid/utils";

import styles from "./badge.module.css";

/**
 * Every hue paired with Badge's own bg/fg/border derivation. Avatar imports
 * this rather than rebuilding the pairing, so the two wear one treatment.
 */
export const badgeColorStyles = paletteVariantStyles(styles["colored"]);

export const badgeVariants = cva({
  variants: {
    /** Surface treatment: `solid` fills, `subtle` tints, `ghost` paints only the text. Defaults to `subtle`. */
    variant: {
      solid: styles["variant-solid"],
      subtle: styles["variant-subtle"],
      ghost: styles["variant-ghost"],
    },
    size: {
      small: styles["size-small"],
      medium: styles["size-medium"],
      large: styles["size-large"],
    },
    color: {
      ...badgeColorStyles,
      neutral: cx(badgeColorStyles.neutral, styles["neutral"]),
    },
  },
  defaultVariants: {
    variant: "subtle",
    size: "medium",
  },
});
