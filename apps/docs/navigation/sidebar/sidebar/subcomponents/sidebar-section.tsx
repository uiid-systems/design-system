"use client";

import { List, Separator, Stack, Text } from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";
import { useId } from "react";

import { railHidden, useSidebarRail } from "../sidebar-rail-context";
import type { SidebarSectionProps } from "../sidebar.types";

import styles from "../sidebar.module.css";

export const SidebarSection = ({
  label,
  className,
  children,
}: SidebarSectionProps) => {
  const labelId = useId();
  const rail = useSidebarRail();

  return (
    <Stack
      data-slot="sidebar-section"
      gap={1}
      className={cx(styles["sidebar-section"], className)}
    >
      {label && (
        // Hidden in the rail, it still names the list through aria-labelledby.
        <Text
          render={<div />}
          id={labelId}
          {...railHidden(rail)}
          data-slot="sidebar-section-label"
          size={-1}
          emphasis="muted"
          pl={2}
          py={1}
          className={cx(
            styles["sidebar-section-label"],
            styles["sidebar-rail-fade"],
          )}
        >
          {label}
        </Text>
      )}
      {/* The rail hides the label, so a short line divides the section from the one above instead. */}
      {label && (
        <Separator
          aria-hidden
          data-slot="sidebar-section-separator"
          data-rail={rail ? "" : undefined}
          className={styles["sidebar-section-separator"]}
        />
      )}
      <List
        data-slot="sidebar-section-list"
        aria-labelledby={label ? labelId : undefined}
        gap={0.5}
      >
        {children}
      </List>
    </Stack>
  );
};
SidebarSection.displayName = "SidebarSection";
