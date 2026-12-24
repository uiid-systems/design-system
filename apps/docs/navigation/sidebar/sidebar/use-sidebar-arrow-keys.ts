"use client";

import type { KeyboardEvent } from "react";

import { useSidebar } from "../provider/useSidebar";
import { takesArrowKey } from "./sidebar-arrow-keys.utils";

/* Depends on the slots `SidebarRow` and `SidebarGroup` set, and on a group's `data-id`. */
const ROW = '[data-slot^="sidebar-"][data-slot$="-row"]';
const GROUP = '[data-slot="sidebar-group"]';
const GROUP_HEADER = '[data-slot="sidebar-group-row"]';
const GROUP_PANEL = '[data-slot="sidebar-group-panel"]';

const headerOf = (group: Element | null) =>
  group?.querySelector<HTMLElement>(GROUP_HEADER) ?? null;
const isOpen = (header: HTMLElement | null) =>
  header?.getAttribute("aria-expanded") === "true";

/** The rows focus can move to, top to bottom: not a disabled row, nor one in a closed group, even as it animates shut, nor one the rail hides. */
const focusableRows = (list: HTMLElement) =>
  [...list.querySelectorAll<HTMLElement>(ROW)].filter(
    (row) =>
      row.tabIndex >= 0 &&
      !row.closest("[inert]") &&
      (!row.closest(GROUP_PANEL) || isOpen(headerOf(row.closest(GROUP)))),
  );

type SidebarArrowKeysOptions = {
  /** In the rail, what right does on a group's icon. Groups can't open in place there, so left does nothing. */
  onEnterGroup?: (header: HTMLElement) => void;
};

/**
 * Arrow keys for a list of rows. Spread the result on the element around them. Everything the arrows do there is in
 * here, so a library can replace it. The rail's flyout is a menu, with its own keys.
 *
 * - Up and down move between the rows on show, and stop at the ends.
 * - Right opens the group whose header has focus. In the rail it goes into the group's flyout.
 * - Left closes it. From a row inside, it closes the group and moves to its header.
 * - On a row outside a group, left and right are not handled, so a page's own shortcuts still get them.
 *
 * Every row stays a tab stop. LTR only, as the sidebar is.
 */
export function useSidebarArrowKeys({
  onEnterGroup,
}: SidebarArrowKeysOptions = {}) {
  const { setGroupOpen } = useSidebar();

  const onKeyDownCapture = (event: KeyboardEvent<HTMLElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
      return;

    const list = event.currentTarget;
    const row = event.target as HTMLElement;
    // Keys in a portaled popup come through here too, as do those of other controls in the list.
    if (!list.contains(row) || !row.matches(ROW)) return;

    const group = row.closest<HTMLElement>(GROUP);
    const header = headerOf(group);
    const id = group?.dataset.id;
    // Left and right on a row outside a group go on to the page, which may step through something with them.
    if (!takesArrowKey(event.key, Boolean(header && id))) return;

    // Before the row sees it: a group's header is also its flyout's trigger, which opens on an arrow key.
    event.preventDefault();
    event.stopPropagation();

    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      const rows = focusableRows(list);
      rows[rows.indexOf(row) + (event.key === "ArrowDown" ? 1 : -1)]?.focus();
      return;
    }

    if (!header || !id) return;

    if (onEnterGroup) {
      if (event.key === "ArrowRight") onEnterGroup(header);
      return;
    }

    if (event.key === "ArrowRight") {
      if (row === header && !isOpen(header)) setGroupOpen(id, true);
    } else if (isOpen(header)) {
      // First, so focus isn't in the rows as they hide.
      header.focus();
      setGroupOpen(id, false);
    }
  };

  return { onKeyDownCapture };
}
