"use client";

import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { CheckIcon } from "@uiid/icons/check";
import { cx } from "@uiid/utils";

import type { ComboboxItemIndicatorProps } from "../combobox.types";

import styles from "../combobox.module.css";

/**
 * Marks the selected row. It stays mounted on every row by default, hidden by
 * CSS until the row is selected, so picking one never changes its width.
 */
export const ComboboxItemIndicator = ({
  className,
  keepMounted = true,
  children,
  ...props
}: ComboboxItemIndicatorProps) => {
  return (
    <BaseCombobox.ItemIndicator
      data-slot="combobox-item-indicator"
      className={cx(styles["combobox-item-indicator"], className)}
      keepMounted={keepMounted}
      {...props}
    >
      {children ?? (
        <CheckIcon className={styles["combobox-item-indicator-check"]} />
      )}
    </BaseCombobox.ItemIndicator>
  );
};
ComboboxItemIndicator.displayName = "ComboboxItemIndicator";
