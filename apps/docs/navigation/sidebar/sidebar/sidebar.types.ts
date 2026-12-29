import type { ButtonProps, GroupProps } from "@uiid/design-system";
import type {
  ComponentProps,
  ComponentType,
  ReactElement,
  ReactNode,
  SVGProps,
} from "react";

import type { ResizableWidth } from "@/components/resize-handle";

import type { PagePanel } from "../provider/pagePanels";

/** An icon component, e.g. `UsersIcon`. */
export type SidebarIcon = ComponentType<SVGProps<SVGSVGElement>>;

export type SidebarProps = ComponentProps<"div">;
export type SidebarHeaderProps = ComponentProps<"div">;
export type SidebarContentProps = ComponentProps<"div">;
export type SidebarFooterProps = ComponentProps<"div">;
export type SidebarInsetProps = ComponentProps<"div">;
export type SidebarToggleProps = Pick<ButtonProps, "className" | "onClick">;
export type SidebarOverlayTriggerProps = Pick<
  ButtonProps,
  "className" | "onClick"
> & {
  /** Names the button, which shows only an icon. */
  label?: string;
};

export type SidebarBrandProps = {
  /** The app's home link, e.g. `<Link href="/" />`. */
  render: ReactElement;
  /** Names the link, e.g. "Home". */
  label: string;
  /** The logo. The link's `label` names it, so hide the logo from screen readers. */
  children: ReactNode;
  className?: string;
};

export type SidebarSectionProps = {
  /** Names the section's list, e.g. "Workspace". */
  label?: string;
  className?: string;
  children: ReactNode;
};

type SidebarItemBaseProps = {
  id: string;
  label: string;
  icon?: SidebarIcon;
  active?: boolean;
  /** A count or "!" at the end of the row, or a dot on its icon. Hovering or focusing the row explains it. */
  badge?: SidebarBadgeProps;
  /** Trailing content after the count, e.g. a chevron. */
  children?: ReactNode;
  /** Keeps the row's tooltip shut while a popup the app opened from it is showing. */
  popupOpen?: boolean;
  className?: string;
};

export type SidebarItemProps = SidebarItemBaseProps &
  (
    | {
        disabled?: false;
        /** The app's link, e.g. `<Link href="/reports" />`, or `<button type="button" onClick={…} />` for an action. */
        render: ReactElement;
      }
    | {
        /**
         * Dims the item. It's never the current page and shows no badge; `children` still trail the label, and the
         * row's name reads them, expanded and in the rail, so a lock named "Locked" makes it "Reports Locked".
         */
        disabled: true;
        /**
         * Optional while disabled. Given, the row is this element, operable and focusable, e.g. a popover trigger that
         * says why, and the app owns its semantics: the sidebar adds no `aria-disabled`. Without it, the row is an
         * inert `<span role="link" aria-disabled="true">` that Tab skips.
         */
        render?: ReactElement;
      }
  );

export type SidebarSubItemProps = SidebarItemProps;

export type SidebarGroupProps = {
  /** Keys the group in the provider's `openGroups`. */
  id: string;
  label: string;
  icon?: SidebarIcon;
  /** True when a child is the current page. It styles the header, which isn't a page itself. */
  active?: boolean;
  /** Shows a dot on the icon while the group is closed, and always in the rail, explained by this description. */
  indicator?: { description: string };
  /**
   * The link the group's rail icon follows: the first page in the group the user can see.
   * Without it, the rail icon expands the sidebar with the group open.
   */
  railRender?: ReactElement;
  /** `SidebarSubItem`s. */
  children: ReactNode;
  className?: string;
};

export type SidebarPanelProps = {
  /** Shows the panel while the provider's `panel` equals it. Panels take any id. */
  value: string;
  /** The panel's title, and its name for screen readers. */
  label: string;
  /**
   * What screen readers list the panel as. A list of links is navigation, the default. Anything else is a region.
   */
  landmark?: "navigation" | "region";
  /** `SidebarSection`s, usually. */
  children: ReactNode;
  /** The width it starts at, in rem. Defaults to 16, as the main nav does. The user can drag it, and the browser remembers. */
  defaultWidth?: number;
  /** The narrowest it can be dragged to, in rem. Defaults to 14, or 2 under the width it starts at if that is less. */
  minWidth?: number;
  /** The widest it can be dragged to, in rem. Defaults to 24, or 8 over the width it starts at if that is more. The same as `minWidth` leaves out the handle. */
  maxWidth?: number;
  className?: string;
};

export type SidebarResizeHandleProps = {
  /** The width it changes. Defaults to the main nav's. */
  width?: ResizableWidth;
  /** What a screen reader calls it. */
  label?: string;
  /** Where focus goes if the handle has it as it leaves. Defaults to the sidebar's toggle. */
  returnFocus?: () => HTMLElement | undefined;
};

export type SidebarPanelTriggerProps = Pick<
  SidebarItemProps,
  "label" | "className"
> &
  Required<Pick<SidebarItemProps, "icon">> &
  Pick<SidebarGroupProps, "indicator"> & {
    /** The panel it opens. */
    value: string;
    /** The current page belongs to the panel, so the row stays highlighted while the panel is closed. */
    active?: boolean;
  };

/** Everything a `SidebarPanel` takes, its widths included, and what the page adds: the row's icon, and whether it starts open. */
export type SidebarPagePanelProps = SidebarPanelProps &
  Pick<SidebarPanelTriggerProps, "icon"> & {
    /**
     * Opens the panel as the page arrives. The user can still close it. The server's HTML can't hold a page's panel, so
     * on a full load the page shows without it first, then shifts as it opens. Moving between pages, it's there at once.
     */
    defaultOpen?: boolean;
    /** The least the page must keep beside the panel, in rem, for `defaultOpen` to open it. Without it, it always opens. */
    minPageWidth?: number;
  };

export type SidebarPageSectionProps = Omit<SidebarSectionProps, "children"> & {
  /** The panels the page on screen should bring, for the server to render their rows. Keep it the same array between renders. */
  expected?: PagePanel[];
};

export type SidebarPanelCloseProps = {
  /** Names the button. Defaults to "Close", then the panel's label. */
  label?: string;
  className?: string;
};

export type SidebarBadgeProps = {
  count?: number;
  /** Shows "!" instead of a count, for a problem that has no number. `indicator` wins over it. */
  alert?: boolean;
  /** Shows a dot on the row's icon instead of a count. A row without an icon shows nothing. */
  indicator?: boolean;
  /** Shown in the tooltip and read by screen readers. */
  description: string;
};

export type SidebarAccountMenuProps = {
  /** The trigger's label, and the first line of the menu. In the rail, where only the icon shows, it names the trigger. */
  name: string;
  /** Shown under the name at the top of the menu. */
  email?: string;
  /** A short label after the name, on the trigger and in the menu's header, e.g. "Beta". Hidden in the rail. */
  badge?: string;
  /** `SidebarAccountMenuItem`s, split with `SidebarAccountMenuSeparator`. */
  children: ReactNode;
  className?: string;
};

export type SidebarAccountMenuItemProps = {
  label: string;
  icon?: SidebarIcon;
  /** The app's link, e.g. `<Link href="/account" />`. Without it the item is a button. */
  render?: ReactElement;
  onClick?: () => void;
  className?: string;
};

export type SidebarAccountMenuSeparatorProps = {
  className?: string;
};

export type SidebarWorkspace = {
  id: string;
  name: string;
  /** The user's role in the workspace, e.g. "Admin". Shown at the end of its row, and matched by search. */
  role?: string;
  /** A second line under the name, e.g. its region. Matched by search. */
  description?: string;
  /** The avatar's letters. Defaults to the first letters of the name's first and last words. */
  initials?: string;
  /** A short label after the name, on the trigger and in its row, e.g. "Beta". Hidden in the rail. */
  badge?: string;
};

export type SidebarWorkspaceSwitcherProps = {
  /** Every workspace the user can switch to, always including the current one. */
  workspaces: SidebarWorkspace[];
  /** The current workspace's `id`, one of `workspaces`. */
  value: string;
  /** Called with the chosen workspace's `id`. Never called for the current one. */
  onValueChange: (id: string) => void;
  /** Fires when the popup opens or closes, so the app can load the list lazily. */
  onOpenChange?: (open: boolean) => void;
  /** Shows a spinner in the popup while the list loads. */
  loading?: boolean;
  /**
   * Rendered at the bottom of the popup, outside the list. Tab reaches it. Use `SidebarWorkspaceSwitcherFooterItem`s,
   * e.g. a "Workspace settings" link.
   */
  footer?: ReactNode;
  className?: string;
};

export type SidebarWorkspaceSwitcherFooterItemProps = {
  label: string;
  icon?: SidebarIcon;
  /** The app's link, e.g. `<Link href="/settings/general" />`. Without it the row is a button. */
  render?: GroupProps["render"];
  onClick?: () => void;
  className?: string;
};
