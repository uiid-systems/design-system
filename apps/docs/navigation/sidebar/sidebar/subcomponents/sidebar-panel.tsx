"use client";

import { Box, Group, Separator, Stack, Text } from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";
import { useLayoutEffect, useMemo, useRef, type KeyboardEvent } from "react";

import { TurnWidth } from "@/components/resize-handle";

import { useSidebar } from "../../provider/useSidebar";
import {
  SidebarPanelLabelContext,
  useSidebarPanels,
} from "../sidebar-panel-context";
import { panelWidth } from "../sidebar-panel.utils";
import { SidebarRailContext } from "../sidebar-rail-context";
import { SIDEBAR_ITEM_INSET, SIDEBAR_PADDING } from "../sidebar.constants";
import type { SidebarPanelProps } from "../sidebar.types";
import { useSidebarArrowKeys } from "../use-sidebar-arrow-keys";
import { SidebarPanelClose } from "./sidebar-panel-close";
import { SidebarResizeHandle } from "./sidebar-resize-handle";

import styles from "../sidebar.module.css";

/** A panel beside the rail, shown while the provider's `panel` is its `value`. It must sit inside `Sidebar`. From a page, use `SidebarPagePanel`. */
export const SidebarPanel = ({
  value,
  label,
  landmark = "navigation",
  children,
  defaultWidth,
  minWidth,
  maxWidth,
  className,
}: SidebarPanelProps) => {
  const { panel, setPanel } = useSidebar();
  const panels = useSidebarPanels();
  const arrowKeys = useSidebarArrowKeys();
  const open = panel === value;
  const ref = useRef<HTMLElement>(null);
  const width = useMemo(
    () => panelWidth(value, defaultWidth, minWidth, maxWidth),
    [value, defaultWidth, minWidth, maxWidth],
  );

  // Focus inside moves to the trigger as the panel closes, instead of dropping to the body as it turns inert.
  useLayoutEffect(() => {
    if (!open && ref.current?.contains(document.activeElement))
      panels?.trigger(value)?.focus();
  }, [open, panels, value]);

  // Escape from a portaled popup inside the panel bubbles here through React, so only the panel's own DOM counts.
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (!open || event.key !== "Escape" || event.defaultPrevented) return;
    if (!event.currentTarget.contains(event.target as Node)) return;
    event.preventDefault();
    setPanel(null);
  };

  return (
    <SidebarPanelLabelContext.Provider value={label}>
      <SidebarRailContext.Provider value={false}>
        <Box
          ref={ref}
          render={landmark === "region" ? <section /> : <nav />}
          id={panels?.panelId(value)}
          data-slot="sidebar-panel"
          data-id={value}
          data-open={open ? "" : undefined}
          aria-label={label}
          aria-hidden={open ? undefined : true}
          inert={!open}
          className={cx(styles["sidebar-panel"], className)}
          {...arrowKeys}
          onKeyDown={onKeyDown}
        >
          {open && <TurnWidth width={width} />}
          <Separator orientation="vertical" aria-hidden />
          <Stack grow className={styles["sidebar-panel-inner"]}>
            <Group
              data-slot="sidebar-panel-header"
              ax="space-between"
              ay="center"
              gap={2}
              p={SIDEBAR_PADDING}
              pl={SIDEBAR_PADDING + SIDEBAR_ITEM_INSET}
              className={styles["sidebar-panel-header"]}
            >
              <Text
                data-slot="sidebar-panel-title"
                size={1}
                weight="normal"
                className={styles["sidebar-panel-title"]}
              >
                {label}
              </Text>
              <SidebarPanelClose />
            </Group>
            <Stack
              data-slot="sidebar-panel-body"
              grow
              gap={4}
              p={SIDEBAR_PADDING}
              className={styles["sidebar-panel-body"]}
            >
              {children}
            </Stack>
          </Stack>
          {open && width.min < width.max && (
            <SidebarResizeHandle
              width={width}
              label={`Resize ${label}`}
              returnFocus={() => panels?.trigger(value)}
            />
          )}
        </Box>
      </SidebarRailContext.Provider>
    </SidebarPanelLabelContext.Provider>
  );
};
SidebarPanel.displayName = "SidebarPanel";
