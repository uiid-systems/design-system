import { Group } from "@uiid/layout";
import { Text } from "@uiid/typography";
import { cx } from "@uiid/utils";

import type { BadgeProps } from "./badge.types";
import { badgeVariants } from "./badge.variants";

import styles from "./badge.module.css";

export const Badge = ({
  variant,
  size,
  color,
  family,
  className,
  children,
  ...props
}: BadgeProps) => {
  return (
    <Group
      data-slot="badge"
      className={cx(
        styles["badge"],
        badgeVariants({ variant, size, color }),
        className,
      )}
      ay="center"
      {...props}
    >
      <Text
        data-slot="badge-text"
        className={styles["badge-text"]}
        size={-1}
        weight="bold"
        family={family}
      >
        {children}
      </Text>
    </Group>
  );
};
Badge.displayName = "Badge";
