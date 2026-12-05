"use client";

import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { paletteClassName } from "@uiid/tokens";
import { cx } from "@uiid/utils";

import { useFieldRowDescribedBy } from "../../field/field-row-context";
import { SWITCH_DEFAULT_SIZE } from "../switch.constants";
import type { SwitchRootProps } from "../switch.types";
import { switchVariants } from "../switch.variants";

import styles from "../switch.module.css";

export const SwitchRoot = ({
  size = SWITCH_DEFAULT_SIZE,
  color,
  className,
  children,
  "aria-describedby": ariaDescribedBy,
  ...props
}: SwitchRootProps) => {
  const colorClassName = paletteClassName(color, styles["color"]);
  // Base UI appends the field's own message ids to this and dedupes them.
  const rowDescribedBy = useFieldRowDescribedBy();
  const describedBy =
    [rowDescribedBy, ariaDescribedBy].filter(Boolean).join(" ") || undefined;

  return (
    <BaseSwitch.Root
      data-slot="switch-root"
      aria-describedby={describedBy}
      className={cx(
        styles["switch-root"],
        switchVariants({ size }),
        colorClassName,
        className,
      )}
      {...props}
    >
      {children}
    </BaseSwitch.Root>
  );
};
SwitchRoot.displayName = "SwitchRoot";
