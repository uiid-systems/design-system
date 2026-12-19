import { Stack } from "@uiid/layout";
import { cx } from "@uiid/utils";

import type { CardThumbnailProps } from "../card.types";

import styles from "../card.module.css";

export const CardThumbnail = ({
  className,
  children,
  w = "full",
  ...props
}: CardThumbnailProps) => {
  return (
    <Stack
      data-slot="card-thumbnail"
      className={cx(styles["card-thumbnail"], className)}
      w={w}
      {...props}
    >
      {children}
    </Stack>
  );
};
CardThumbnail.displayName = "CardThumbnail";
