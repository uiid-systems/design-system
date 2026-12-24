"use client";

import { Menu } from "@base-ui/react/menu";
import { Card, Group, Stack, Text } from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";
import {
  ChevronDownIcon,
  ChevronRightIcon,
  CircleUserRoundIcon,
} from "@uiid/icons";
import { useState } from "react";

import { useSidebar } from "../../provider/useSidebar";
import { railHidden } from "../sidebar-rail-context";
import {
  SIDEBAR_ACCOUNT_MENU_ALIGN,
  SIDEBAR_ACCOUNT_MENU_SIDE,
  SIDEBAR_ACCOUNT_MENU_SIDE_OFFSET,
  SIDEBAR_RAIL_ITEM_SIZE,
  SIDEBAR_ROW_HEIGHT,
} from "../sidebar.constants";
import type { SidebarAccountMenuProps } from "../sidebar.types";
import { SidebarAccountMenuSeparator } from "./sidebar-account-menu-separator";
import { SidebarLabelBadge } from "./sidebar-badge";

import styles from "../sidebar.module.css";

/** The footer's account trigger and its menu. It must sit inside a `SidebarProvider`. */
export const SidebarAccountMenu = ({
  name,
  email,
  badge,
  children,
  className,
}: SidebarAccountMenuProps) => {
  const { rail } = useSidebar();
  const [open, setOpen] = useState(false);
  const Chevron = open ? ChevronDownIcon : ChevronRightIcon;

  return (
    <Menu.Root open={open} onOpenChange={setOpen}>
      <Group
        render={<Menu.Trigger />}
        data-slot="sidebar-account-menu-trigger"
        aria-label={rail ? [name, badge].filter(Boolean).join(", ") : undefined}
        gap={2}
        ay="center"
        w={rail ? SIDEBAR_RAIL_ITEM_SIZE : "full"}
        h={rail ? SIDEBAR_RAIL_ITEM_SIZE : SIDEBAR_ROW_HEIGHT}
        pr={2}
        rounded
        className={cx(
          styles["sidebar-item-row"],
          styles["sidebar-account-menu-trigger"],
          rail && styles["sidebar-account-menu-trigger-rail"],
          className,
        )}
      >
        <span
          data-slot="sidebar-account-menu-trigger-icon"
          className={styles["sidebar-item-icon"]}
        >
          <CircleUserRoundIcon
            aria-hidden
            className={styles["sidebar-item-icon-svg"]}
          />
        </span>
        <Group
          render={<span />}
          data-slot="sidebar-account-menu-trigger-text"
          {...railHidden(rail)}
          gap={2}
          ay="center"
          className={cx(
            styles["sidebar-trigger-text"],
            styles["sidebar-rail-fade"],
          )}
        >
          <Text
            data-slot="sidebar-account-menu-trigger-label"
            className={styles["sidebar-item-label"]}
          >
            {name}
          </Text>
          <Group render={<span />} ml="auto" gap={2} ay="center">
            {badge && (
              <SidebarLabelBadge
                label={badge}
                slot="sidebar-account-menu-trigger-badge"
              />
            )}
            <Group
              render={<span />}
              data-slot="sidebar-account-menu-trigger-chevron"
              ay="center"
              className={styles["sidebar-item-trailing"]}
            >
              <Chevron aria-hidden />
            </Group>
          </Group>
        </Group>
      </Group>
      <Menu.Portal>
        <Menu.Positioner
          side={SIDEBAR_ACCOUNT_MENU_SIDE}
          align={SIDEBAR_ACCOUNT_MENU_ALIGN}
          sideOffset={SIDEBAR_ACCOUNT_MENU_SIDE_OFFSET}
          className={styles["sidebar-account-menu-positioner"]}
        >
          <Menu.Popup
            data-slot="sidebar-account-menu-popup"
            render={<Card shadow p={1} gap={0} />}
            className={styles["sidebar-account-menu-popup"]}
          >
            <Stack
              data-slot="sidebar-account-menu-header"
              px={3}
              py={1.5}
              className={styles["sidebar-account-menu-header"]}
            >
              <Group gap={2} ax="space-between" ay="center">
                <Text data-slot="sidebar-account-menu-name">{name}</Text>
                {badge && (
                  <SidebarLabelBadge
                    label={badge}
                    slot="sidebar-account-menu-badge"
                  />
                )}
              </Group>
              {email && (
                <Text
                  data-slot="sidebar-account-menu-email"
                  size={-1}
                  emphasis="muted"
                >
                  {email}
                </Text>
              )}
            </Stack>
            <SidebarAccountMenuSeparator />
            {children}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
};
SidebarAccountMenu.displayName = "SidebarAccountMenu";
