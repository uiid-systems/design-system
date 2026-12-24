import { Group } from "@uiid/design-system";

import { HEADER_SPACING, SHELL_BAR_HEIGHT } from "@/constants";

import { SHELL_BORDER_WIDTH } from "../shell.constants";
import type { ShellBarProps } from "../shell.types";

/**
 * The strip across the top of a shell column. The sidebar's title and the
 * page header both render through it, so their heights and bottom borders
 * always line up.
 */
export const ShellBar = ({ children, ...props }: ShellBarProps) => {
  return (
    <Group
      data-slot="shell-bar"
      flex="none"
      ay="center"
      gap={HEADER_SPACING}
      px={HEADER_SPACING}
      h={SHELL_BAR_HEIGHT}
      bb={SHELL_BORDER_WIDTH}
      w="full"
      {...props}
    >
      {children}
    </Group>
  );
};
ShellBar.displayName = "ShellBar";
