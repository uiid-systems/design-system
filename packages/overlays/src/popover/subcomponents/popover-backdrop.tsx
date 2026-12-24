"use client";

import { Popover as BasePopover } from "@base-ui/react/popover";
import { cx, useComposedRefs } from "@uiid/utils";

import { useBackdropCutout } from "../../shared/use-backdrop-cutout";
import type { PopoverBackdropProps } from "../popover.types";

import styles from "../popover.module.css";

export const PopoverBackdrop = ({
  className,
  spotlight,
  ref,
  ...props
}: PopoverBackdropProps) => {
  const composedRef = useComposedRefs(ref, useBackdropCutout(spotlight));

  return (
    <BasePopover.Backdrop
      data-slot="popover-backdrop"
      className={cx(styles["popover-backdrop"], className)}
      ref={composedRef}
      {...props}
    />
  );
};
PopoverBackdrop.displayName = "PopoverBackdrop";
