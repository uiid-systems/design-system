import type { Menu } from "@base-ui/react/menu";
import { flushSync } from "react-dom";

import type { SidebarFlyoutPayload } from "./sidebar-flyout-context";

type Handle = Menu.Handle<SidebarFlyoutPayload>;

/* Depends on the slots `SidebarGroup` and `SidebarFlyout` set, and on their `data-id`, which is the group's. */
const HEADER = '[data-slot="sidebar-group-row"]';
const FLYOUT = '[data-slot="sidebar-flyout"]';

export const groupHeader = (group: Element | null | undefined) =>
  group?.querySelector<HTMLElement>(HEADER);

/** The group whose flyout has focus. */
export const focusedFlyoutId = () =>
  document.activeElement?.closest<HTMLElement>(FLYOUT)?.dataset.id;

/** Shows the group's flyout beside its icon. Focus stays where it is. */
export const showFlyout = (handle: Handle, header: HTMLElement) => {
  if (header.getAttribute("aria-expanded") !== "true") handle.open(header.id);
};

/** Moves focus from a group's icon to the first page in its flyout. */
export const enterFlyout = (handle: Handle, header: HTMLElement) => {
  flushSync(() => showFlyout(handle, header));
  // Between groups, Base UI keeps a copy of the last one's pages in the flyout while it fades out.
  document
    .querySelector<HTMLElement>(
      `${FLYOUT} [role="menuitem"]:not([data-previous] *)`,
    )
    ?.focus();
};

/** Moves focus from the open flyout back to its group's icon. The flyout stays open. */
export const leaveFlyout = (id: string | undefined) => {
  if (!id) return;
  groupHeader(
    document.querySelector(
      `[data-slot="sidebar-group"][data-id="${CSS.escape(id)}"]`,
    ),
  )?.focus();
};
