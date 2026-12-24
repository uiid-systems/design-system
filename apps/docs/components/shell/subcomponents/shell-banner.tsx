"use client";

import { Group, Text } from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";

import { BANNER_SPACING, HEADER_SPACING } from "@/constants";

import { SHELL_BORDER_WIDTH } from "../shell.constants";
import { useAnnounce } from "../shell.hooks";
import type { ShellBannerProps } from "../shell.types";

import styles from "../shell.module.css";

/**
 * A full-width strip, as tall as its content. The global banner and the page
 * banner both render through it, so they look alike. Plain text is set as
 * `Text`. Anything else, such as a row of links, is laid out by the strip's own
 * `Group` props.
 *
 * It is a named region, so it can be found at any time. One that appears or
 * changes while the app is open is read out too, through `ShellAnnouncer`. One
 * that comes with the first page isn't, since the page itself is being read.
 */
export const ShellBanner = ({
  urgent = false,
  className,
  children,
  ...props
}: ShellBannerProps) => {
  const ref = useAnnounce<HTMLElement>(urgent);

  return (
    <Group
      data-slot="shell-banner"
      render={<section ref={ref} />}
      className={cx(styles["shell-banner"], className)}
      flex="none"
      px={HEADER_SPACING}
      py={BANNER_SPACING}
      bb={SHELL_BORDER_WIDTH}
      w="full"
      {...props}
    >
      {typeof children === "string" || typeof children === "number" ? (
        <Text>{children}</Text>
      ) : (
        children
      )}
    </Group>
  );
};
ShellBanner.displayName = "ShellBanner";
