import { Stack } from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";

import type { ShellFrameProps } from "../shell.types";
import { ShellAnnouncer } from "./shell-announcer";

import styles from "../shell.module.css";

/**
 * The banner over the sidebar and the page, which share the height it
 * leaves.
 */
export const ShellFrame = ({
  banner,
  className,
  children,
  ...props
}: ShellFrameProps) => {
  return (
    <Stack
      data-slot="shell-frame"
      className={cx(styles["shell-frame"], className)}
      h="full"
      w="full"
      {...props}
    >
      {banner}
      <div data-slot="shell-content" className={styles["shell-content"]}>
        {children}
      </div>
      <ShellAnnouncer />
    </Stack>
  );
};
ShellFrame.displayName = "ShellFrame";
