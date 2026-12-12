"use client";

import { Select as BaseSelect } from "@base-ui/react/select";
import { cx } from "@uiid/utils";

import type { SelectPositionerProps } from "../select.types";

import styles from "../select.module.css";

/**
 * Mounts the scroll arrows only while `alignItemWithTrigger` is on, Base UI's
 * default. A mounted arrow makes Base UI hide the list's scrollbar unless the
 * select was opened by touch, which suits the aligned popup, where Base UI
 * scrolls the selected row onto the trigger. Anchored below the trigger, the
 * list scrolls like any other, so a mouse gets its scrollbar back.
 */
export const SelectPositioner = ({
  children,
  className,
  alignItemWithTrigger = true,
  ...props
}: SelectPositionerProps) => {
  return (
    <BaseSelect.Positioner
      data-slot="select-positioner"
      className={cx(styles["select-positioner"], className)}
      sideOffset={4}
      alignItemWithTrigger={alignItemWithTrigger}
      {...props}
    >
      {alignItemWithTrigger && (
        <BaseSelect.ScrollUpArrow data-slot="select-scroll-up-arrow" />
      )}
      {children}
      {alignItemWithTrigger && (
        <BaseSelect.ScrollDownArrow data-slot="select-scroll-down-arrow" />
      )}
    </BaseSelect.Positioner>
  );
};
SelectPositioner.displayName = "SelectPositioner";
