import { cva, type VariantProps } from "@uiid/utils";

import styles from "./popup-layer.module.css";

/**
 * Text and row padding for the list, the empty message and the status line.
 * No default: without a `size` the parts take no tier class at all.
 */
export const popupLayerSizeVariants = cva({
  variants: {
    size: {
      small: styles["size-small"],
      medium: styles["size-medium"],
      large: styles["size-large"],
    },
  },
});

export type PopupLayerSize = NonNullable<
  VariantProps<typeof popupLayerSizeVariants>["size"]
>;
