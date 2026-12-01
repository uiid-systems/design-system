import { Separator as BaseSeparator } from "@base-ui/react/separator";
import { cx } from "@uiid/utils";

import { Box } from "../box/box";
import { ConditionalRender } from "../conditional-render/conditional-render";
import { Group } from "../group/group";
import { Stack } from "../stack/stack";
import { SwitchRender } from "../switch-render/switch-render";
import type { SeparatorProps } from "./separator.types";
import { separatorVariants } from "./separator.variants";

import styles from "./separator.module.css";

export const Separator = ({
  shade,
  orientation = "horizontal",
  className,
  children,
  render: _render,
  ...props
}: SeparatorProps) => {
  if (children) {
    const lineClass = cx(
      styles["separator"],
      styles["line"],
      styles[`line-${orientation}`],
      separatorVariants({ shade }),
    );

    return (
      <SwitchRender
        condition={orientation === "horizontal"}
        render={{
          true: <Group ay="center" gap={2} w="full" />,
          false: <Stack ax="center" gap={2} h="full" />,
        }}
        role="separator"
        aria-orientation={orientation}
        data-slot="separator"
        data-orientation={orientation}
        className={className}
        {...props}
      >
        <Box data-slot="separator-line" className={lineClass} />
        <ConditionalRender
          condition={typeof children === "string"}
          render={<span className={styles["label"]} />}
        >
          {children}
        </ConditionalRender>
        <Box data-slot="separator-line" className={lineClass} />
      </SwitchRender>
    );
  }

  return (
    <BaseSeparator
      data-slot="separator"
      render={_render ?? <Box render={<hr />} />}
      className={cx(
        styles["separator"],
        separatorVariants({ shade, orientation }),
        className,
      )}
      orientation={orientation}
      {...props}
    />
  );
};
Separator.displayName = "Separator";
