"use client";

import { Menu } from "@base-ui/react/menu";
import {
  Group,
  Text,
  TooltipPopup,
  TooltipPortal,
  TooltipPositioner,
  TooltipRoot,
  TooltipTrigger,
} from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";
import { useId } from "react";

import type { SidebarSubItemProps } from "../sidebar.types";
import { SidebarBadgeGlyph, sidebarBadgeShows } from "./sidebar-badge";

import styles from "../sidebar.module.css";

/**
 * A `SidebarSubItem` rendered inside the rail's flyout, as one of its menu items. A disabled one is a disabled menu
 * item whatever its `render`: a popover can't open from inside the menu.
 */
export const SidebarFlyoutItem = ({
  id,
  label,
  icon: Icon,
  active: activeProp,
  disabled,
  render,
  badge: badgeProp,
  children,
  className,
}: SidebarSubItemProps) => {
  const descriptionId = useId();
  const active = !disabled && activeProp;
  const badge = disabled ? undefined : badgeProp;
  // A dot sits on the icon, so it doesn't show without one.
  const shown =
    badge && sidebarBadgeShows(badge) && (Icon || !badge.indicator)
      ? badge
      : undefined;
  const trailingBadge = shown && !shown.indicator ? shown : undefined;
  const description = shown?.description;
  const itemProps = {
    "data-slot": "sidebar-flyout-item",
    "data-id": id,
    "data-active": active ? "" : undefined,
    "aria-current": active ? ("page" as const) : undefined,
    "aria-describedby": description ? descriptionId : undefined,
    className: cx(styles["sidebar-flyout-item"], className),
  };

  return (
    <TooltipRoot disabled={!description}>
      <TooltipTrigger
        render={
          disabled ? (
            <Menu.Item label={label} disabled {...itemProps} />
          ) : (
            <Menu.LinkItem
              label={label}
              render={render}
              closeOnClick
              {...itemProps}
            />
          )
        }
      >
        {Icon && (
          <span
            data-slot="sidebar-item-icon"
            className={styles["sidebar-item-icon"]}
          >
            <Icon aria-hidden className={styles["sidebar-item-icon-svg"]} />
            {shown?.indicator && (
              <SidebarBadgeGlyph
                indicator
                className={styles["sidebar-item-dot"]}
              />
            )}
          </span>
        )}
        <Text
          data-slot="sidebar-item-label"
          className={styles["sidebar-item-label"]}
        >
          {label}
        </Text>
        {(trailingBadge || children) && (
          <Group
            render={<span />}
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
        {description && (
          <span hidden id={descriptionId} data-slot="sidebar-badge-description">
            {description}
          </span>
        )}
      </TooltipTrigger>
      {description && (
        <TooltipPortal>
          <TooltipPositioner side="right">
            <TooltipPopup
              data-slot="sidebar-badge-tooltip"
              className={styles["sidebar-tooltip-popup"]}
            >
              {description}
            </TooltipPopup>
          </TooltipPositioner>
        </TooltipPortal>
      )}
    </TooltipRoot>
  );
};
SidebarFlyoutItem.displayName = "SidebarFlyoutItem";
