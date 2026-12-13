"use client";

import { Select as BaseSelect } from "@base-ui/react/select";
import { CheckIcon } from "@uiid/icons/check";
import { ListItem } from "@uiid/lists";
import { cx } from "@uiid/utils";

import type { SelectItemProps } from "../select.types";

import styles from "../select.module.css";

export const SelectItem = <Value = string,>({
  value,
  label,
  description,
  icon,
  className,
  children,
  ...props
}: SelectItemProps<Value>) => {
  return (
    <BaseSelect.Item
      data-slot="select-item"
      value={value}
      label={label}
      {...props}
      className={cx(styles["select-item"], className)}
    >
      {/* `children` goes through `ListItem`'s own escape hatch rather than
          replacing it, so a custom row keeps the wrapper the popup lays out
          against and the indicator stays pinned to the end. The label sits in
          `Select.ItemText`, which Base UI measures to put the selected row's
          text over the trigger's; it wraps the label alone, inline inside the
          label `Text`, so the description stays out of it. */}
      <ListItem
        render={<div />}
        w="full"
        label={
          <BaseSelect.ItemText data-slot="select-item-text" render={<span />}>
            {label}
          </BaseSelect.ItemText>
        }
        description={description}
        icon={icon}
      >
        {children}
      </ListItem>
      {/* Kept mounted on every row so checking one never changes its width,
          and with it the popup's; the CSS hides it until the row is
          selected. `children` replaces Base UI's default `✔️`, which would
          otherwise land inside the icon and in the row's text. */}
      <BaseSelect.ItemIndicator
        data-slot="select-item-indicator"
        className={styles["select-item-indicator"]}
        keepMounted
        render={<CheckIcon />}
      >
        {null}
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  );
};
SelectItem.displayName = "SelectItem";
