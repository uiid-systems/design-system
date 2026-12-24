"use client";

import { Popover as BasePopover } from "@base-ui/react/popover";
import { cx } from "@uiid/utils";

import type { PopoverBackdropProps } from "../popover.types";

import styles from "../popover.module.css";

export const PopoverBackdrop = ({
  className,
  ...props
}: PopoverBackdropProps) => {
  return (
    <BasePopover.Backdrop
      data-slot="popover-backdrop"
      className={cx(styles["popover-backdrop"], className)}
      {...props}
    />
  );
};
PopoverBackdrop.displayName = "PopoverBackdrop";
