"use client";

import NumberFlow from "@number-flow/react";
import { cx } from "@uiid/utils";

import { Text } from "../text/text";
import type { NumberProps } from "./number.types";

import styles from "./number.module.css";

export const Number = ({
  value,
  format,
  locales,
  prefix,
  suffix,
  trend,
  animated,
  plugins,
  className,
  ...props
}: NumberProps) => {
  return (
    <Text
      data-slot="number"
      className={cx(styles["number"], className)}
      {...props}
      render={
        <NumberFlow
          value={value}
          format={format}
          locales={locales}
          prefix={prefix}
          suffix={suffix}
          trend={trend}
          animated={animated}
          plugins={plugins}
        />
      }
    />
  );
};
Number.displayName = "Number";
