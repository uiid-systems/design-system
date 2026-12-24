"use client";

import { Menu } from "@base-ui/react/menu";
import { Card, Stack, Text } from "@uiid/design-system";
import { useEffect, type KeyboardEvent } from "react";

import {
  SidebarFlyoutItemsContext,
  type SidebarFlyoutPayload,
} from "../sidebar-flyout-context";
import { focusedFlyoutId, leaveFlyout } from "../sidebar-flyout.utils";
import {
  SIDEBAR_FLYOUT_ALIGN,
  SIDEBAR_FLYOUT_COLLISION_PADDING,
  SIDEBAR_FLYOUT_SIDE,
  SIDEBAR_FLYOUT_SIDE_OFFSET,
} from "../sidebar.constants";

import styles from "../sidebar.module.css";

type SidebarFlyoutProps = {
  handle: Menu.Handle<SidebarFlyoutPayload>;
  /** Whether the sidebar shows the rail. Expanded, the flyout never opens. */
  rail: boolean;
};

/**
 * Keys inside the flyout. Left and Shift+Tab go back to the group's icon with the flyout still showing, and
 * Escape closes it too.
 * Focus moves first, so it doesn't arrive at the icon afterwards and open the flyout again.
 */
const onFlyoutKey =
  (handle: SidebarFlyoutProps["handle"]) =>
  (event: KeyboardEvent<HTMLElement>) => {
    // Alt and left is the browser's Back.
    const left =
      event.key === "ArrowLeft" &&
      !(event.altKey || event.ctrlKey || event.metaKey || event.shiftKey);
    const back = left || (event.key === "Tab" && event.shiftKey);
    if (event.key !== "Escape" && !back) return;
    event.preventDefault();
    leaveFlyout(event.currentTarget.dataset.id);
    if (back) event.stopPropagation();
    else handle.close();
  };

/**
 * A group's flyout shows while its icon has the pointer or keyboard focus, and only the right arrow moves focus into it.
 * Base UI's menu takes focus as it opens unless told not to. Its popup reads this prop but its types leave it out, so
 * check it when upgrading Base UI.
 */
const KEEP_FOCUS = { initialFocus: false } as object;

/**
 * The one menu every group icon in the rail opens, listing that group's `SidebarSubItem`s. It stays mounted while
 * expanded, so a trigger that outlives the rail keeps its root.
 */
export const SidebarFlyout = ({ handle, rail }: SidebarFlyoutProps) => {
  useEffect(() => {
    if (!rail) handle.close();
  }, [rail, handle]);

  return (
    <Menu.Root
      handle={handle}
      modal={false}
      // The pointer highlights a page without moving focus to it.
      highlightItemOnHover={false}
      onOpenChange={(open, details) => {
        // Pressing an icon follows its link or expands the sidebar, and leaves the flyout as it was.
        if (details.reason === "trigger-press" || (open && !rail))
          return details.cancel();
        // Focus inside goes to the icon before the flyout closes, since arriving afterwards would open it again. A press
        // elsewhere takes focus with it.
        if (!open && details.reason !== "outside-press")
          leaveFlyout(focusedFlyoutId());
      }}
    >
      {({ payload }) => (
        <Menu.Portal>
          <Menu.Positioner
            side={SIDEBAR_FLYOUT_SIDE}
            align={SIDEBAR_FLYOUT_ALIGN}
            sideOffset={SIDEBAR_FLYOUT_SIDE_OFFSET}
            collisionPadding={SIDEBAR_FLYOUT_COLLISION_PADDING}
            // Beside the rail there's no room to flip, so on a short screen it slides up instead.
            collisionAvoidance={{ side: "none", align: "shift" }}
            sticky
            // Mid-switch it can hang past the window's bottom, which an absolute popup would make the page scroll for.
            positionMethod="fixed"
            className={styles["sidebar-flyout-positioner"]}
          >
            <Menu.Popup
              data-slot="sidebar-flyout"
              data-id={payload?.id}
              render={<Card shadow p={1} gap={0} />}
              className={styles["sidebar-flyout-popup"]}
              onKeyDownCapture={onFlyoutKey(handle)}
              {...KEEP_FOCUS}
              // Base UI would return focus to the icon after closing, which opens the flyout again.
              finalFocus={false}
            >
              <Menu.Viewport
                data-slot="sidebar-flyout-viewport"
                className={styles["sidebar-flyout-viewport"]}
              >
                {payload && (
                  <Stack gap={0.5} w="full">
                    <Text
                      render={<div />}
                      data-slot="sidebar-flyout-label"
                      size={-1}
                      emphasis="muted"
                      px={3}
                      py={1}
                    >
                      {payload.label}
                    </Text>
                    <SidebarFlyoutItemsContext.Provider value>
                      <Stack data-slot="sidebar-flyout-list" gap={0.5}>
                        {payload.children}
                      </Stack>
                    </SidebarFlyoutItemsContext.Provider>
                  </Stack>
                )}
              </Menu.Viewport>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      )}
    </Menu.Root>
  );
};
SidebarFlyout.displayName = "SidebarFlyout";
