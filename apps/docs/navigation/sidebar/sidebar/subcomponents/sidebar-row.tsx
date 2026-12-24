"use client";

import {
  Group,
  Separator,
  Stack,
  type StackProps,
  Text,
  TooltipPopup,
  TooltipPortal,
  TooltipPositioner,
  TooltipRoot,
  type TooltipRootProps,
  TooltipTrigger,
} from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";
import { useId, useState, type ReactNode } from "react";

import { useSidebarRail } from "../sidebar-rail-context";
import {
  SIDEBAR_RAIL_ITEM_SIZE,
  SIDEBAR_ROW_HEIGHT,
} from "../sidebar.constants";
import type { SidebarItemProps } from "../sidebar.types";
import { SidebarBadgeGlyph, sidebarBadgeShows } from "./sidebar-badge";

import styles from "../sidebar.module.css";

export type SidebarRowSlot =
  | "sidebar-item"
  | "sidebar-sub-item"
  | "sidebar-group"
  | "sidebar-panel-trigger";

export type SidebarRowProps = SidebarItemProps & {
  slot: SidebarRowSlot;
  /** The `<li>` element. A group passes its Collapsible root, rendered as an `<li>`. */
  root?: StackProps["render"];
  /** Rendered inside the `<li>`, after the row. A group passes its panel. */
  after?: ReactNode;
  /** The row's element opens the rail's flyout, which names the group, so it has no tooltip. */
  flyoutTrigger?: boolean;
};

// Rows hold only spans: a button can't contain divs. The label sits beside the row's element, which it names.
export const SidebarRow = ({
  slot,
  id,
  label,
  icon: Icon,
  active: activeProp,
  disabled,
  render,
  badge: badgeProp,
  children,
  popupOpen = false,
  className,
  root = <li />,
  after,
  flyoutTrigger = false,
}: SidebarRowProps) => {
  const descriptionId = useId();
  const labelId = useId();
  const trailingId = useId();
  const [tooltipOpen, setTooltipOpen] = useState(false);
  const active = !disabled && activeProp;
  const badge = disabled ? undefined : badgeProp;
  // Sub-items keep their labels wherever they render, including the rail's flyout.
  const rail = useSidebarRail() && slot !== "sidebar-sub-item";
  // A dot sits on the icon, and the rail shows a count or "!" as a dot, so neither shows without an icon.
  const shown =
    badge && sidebarBadgeShows(badge) && (Icon || (!badge.indicator && !rail))
      ? badge
      : undefined;
  const dot = shown && (shown.indicator || rail);
  const expandedBadge =
    badge && sidebarBadgeShows(badge) && (Icon || !badge.indicator)
      ? badge
      : undefined;
  const trailingBadge =
    expandedBadge && !expandedBadge.indicator ? expandedBadge : undefined;
  const trailing = trailingBadge || children;
  // With `render` the app's element is operable, e.g. a popover trigger, so the app owns its semantics.
  const element = render ?? <span role="link" aria-disabled="true" />;
  // A disabled row's trailing content, like a lock, says why, so its name reads it in the rail too.
  const railLabel = rail && !(disabled && children) ? label : undefined;
  // A group's header and a panel trigger are toggles, not the page, so only items mark the current page.
  const current =
    active && slot !== "sidebar-group" && slot !== "sidebar-panel-trigger";
  const tooltipDisabled = rail ? flyoutTrigger : !shown;
  // Always controlled: Base UI can't switch a tooltip between controlled and uncontrolled as the sidebar expands.
  const onTooltipOpenChange: TooltipRootProps["onOpenChange"] = (next) =>
    setTooltipOpen(next);

  const row = (
    // In the rail every row without a flyout names itself in a tooltip, disabled or not. Expanded, only a badge needs
    // one. A popup the app opened from the row already names it, so the tooltip stays shut meanwhile.
    <TooltipRoot
      disabled={tooltipDisabled}
      open={tooltipOpen && !tooltipDisabled && !popupOpen}
      onOpenChange={onTooltipOpenChange}
    >
      <Group
        render={<TooltipTrigger render={element} />}
        data-slot={`${slot}-row`}
        aria-label={railLabel}
        aria-labelledby={
          railLabel
            ? undefined
            : trailing
              ? `${labelId} ${trailingId}`
              : labelId
        }
        aria-current={current ? "page" : undefined}
        aria-describedby={shown ? descriptionId : undefined}
        gap={2}
        ay="center"
        w={rail ? SIDEBAR_RAIL_ITEM_SIZE : "full"}
        h={rail ? SIDEBAR_RAIL_ITEM_SIZE : SIDEBAR_ROW_HEIGHT}
        pr={rail ? 0 : 2}
        rounded
        className={styles["sidebar-item-row"]}
      >
        {Icon && (
          <span
            data-slot="sidebar-item-icon"
            className={styles["sidebar-item-icon"]}
          >
            <Icon aria-hidden className={styles["sidebar-item-icon-svg"]} />
            {dot && (
              <SidebarBadgeGlyph
                indicator
                className={styles["sidebar-item-dot"]}
              />
            )}
          </span>
        )}
        {shown && (
          <span hidden id={descriptionId} data-slot="sidebar-badge-description">
            {shown.description}
          </span>
        )}
      </Group>
      {!tooltipDisabled && (
        <TooltipPortal>
          <TooltipPositioner side="right">
            {rail ? (
              // The popup wraps its content in a small Text span, so these are spans at its size.
              <TooltipPopup
                data-slot="sidebar-item-tooltip"
                className={styles["sidebar-tooltip-popup"]}
              >
                <Stack render={<span />} gap={0.5}>
                  <Text size={-1} weight="medium">
                    {label}
                  </Text>
                  {shown && (
                    <Text
                      size={-1}
                      data-slot="sidebar-item-tooltip-description"
                    >
                      {shown.description}
                    </Text>
                  )}
                </Stack>
              </TooltipPopup>
            ) : (
              shown && (
                <TooltipPopup
                  data-slot="sidebar-badge-tooltip"
                  className={styles["sidebar-tooltip-popup"]}
                >
                  {shown.description}
                </TooltipPopup>
              )
            )}
          </TooltipPositioner>
        </TooltipPortal>
      )}
    </TooltipRoot>
  );

  return (
    <Stack
      render={root}
      data-slot={slot}
      data-id={id}
      data-active={active ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      data-rail={rail ? "" : undefined}
      className={cx(
        styles["sidebar-item"],
        slot === "sidebar-sub-item" && styles["sidebar-sub-item"],
        className,
      )}
    >
      {row}
      {/* Hidden in both states: expanded, the row's element reads it through `aria-labelledby`. */}
      <span
        data-slot="sidebar-item-text"
        data-iconless={Icon ? undefined : ""}
        data-rail={rail ? "" : undefined}
        aria-hidden
        className={cx(styles["sidebar-item-text"], styles["sidebar-rail-fade"])}
      >
        <Text
          id={labelId}
          data-slot="sidebar-item-label"
          className={styles["sidebar-item-label"]}
        >
          {label}
        </Text>
        {trailing && (
          <Group
            render={<span />}
            id={trailingId}
            data-slot="sidebar-item-trailing"
            ml="auto"
            ay="center"
            gap={2}
            className={styles["sidebar-item-trailing"]}
          >
            {trailingBadge && (
              <SidebarBadgeGlyph
                count={trailingBadge.count}
                alert={trailingBadge.alert}
              />
            )}
            {children}
          </Group>
        )}
      </span>
      {current && slot === "sidebar-sub-item" && (
        <Separator
          orientation="vertical"
          shade="foreground"
          aria-hidden
          data-slot="sidebar-sub-item-guide"
          className={styles["sidebar-sub-item-guide"]}
        />
      )}
      {after}
    </Stack>
  );
};
SidebarRow.displayName = "SidebarRow";
