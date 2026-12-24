"use client";

import { Menu } from "@base-ui/react/menu";
import { Text } from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";

import type { SidebarAccountMenuItemProps } from "../sidebar.types";

import styles from "../sidebar.module.css";

export const SidebarAccountMenuItem = ({
  label,
  icon: Icon,
  render,
  onClick,
  className,
}: SidebarAccountMenuItemProps) => {
  const content = (
    <>
      {Icon && (
        <Icon
          aria-hidden
          data-slot="sidebar-account-menu-item-icon"
          className={styles["sidebar-account-menu-item-icon"]}
        />
      )}
      <Text data-slot="sidebar-account-menu-item-label">{label}</Text>
    </>
  );
  const itemClassName = cx(styles["sidebar-account-menu-item"], className);

  if (render) {
    return (
      <Menu.LinkItem
        data-slot="sidebar-account-menu-item"
        label={label}
        render={render}
        closeOnClick
        onClick={onClick}
        className={itemClassName}
      >
        {content}
      </Menu.LinkItem>
    );
  }

  return (
    <Menu.Item
      data-slot="sidebar-account-menu-item"
      label={label}
      onClick={onClick}
      className={itemClassName}
    >
      {content}
    </Menu.Item>
  );
};
SidebarAccountMenuItem.displayName = "SidebarAccountMenuItem";
