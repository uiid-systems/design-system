import { Stack } from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";

import type { ShellPageProps } from "../shell.types";

import styles from "../shell.module.css";

/**
 * The header and the page's parts, laid out so none covers another. It goes
 * inside `SidebarInset`, which only follows the sidebar's edge. The header and
 * the parts must be its direct children: the layout rules look for them there.
 */
export const ShellPage = ({
  className,
  children,
  ...props
}: ShellPageProps) => {
  return (
    <Stack
      data-slot="shell-page"
      className={cx(styles["shell-page"], className)}
      w="full"
      {...props}
    >
      {children}
    </Stack>
  );
};
ShellPage.displayName = "ShellPage";
