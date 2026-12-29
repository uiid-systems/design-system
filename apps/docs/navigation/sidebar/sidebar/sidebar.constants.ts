import type { ResizableWidth } from "@/components/resize-handle";

/** The expanded width the user can change. The default is repeated in `sidebar-provider.module.css`. */
export const SIDEBAR_WIDTH: ResizableWidth = {
  variable: "--sidebar-saved-width",
  storageKey: "sidebar-width",
  default: 16,
  min: 14,
  max: 24,
};

/** The rail's width in rem, `--sidebar-width-icon` in the CSS. */
export const SIDEBAR_RAIL_WIDTH = 4;

export const SIDEBAR_BADGE_MAX_COUNT = 99;

/** The header's, content's, footer's and panel's padding, in the design system's spacing steps: 12px, `--sidebar-padding` in the CSS. */
export const SIDEBAR_PADDING = 3;

/** A top-level row's start inset, in the design system's spacing steps: 12px, `--sidebar-item-inset` in the CSS. */
export const SIDEBAR_ITEM_INSET = 3;

/** A row's height in pixels, `--sidebar-row-height` in the CSS. */
export const SIDEBAR_ROW_HEIGHT = 32;

/** A rail row's square, in pixels: the 12px inset, the 16px icon and 12px more, centred in the 64px rail. */
export const SIDEBAR_RAIL_ITEM_SIZE = 40;
export const SIDEBAR_DEFAULT_LABEL = "Main";

/** Names the header's button that opens the sidebar over the page in a narrow window. */
export const SIDEBAR_OVERLAY_TRIGGER_LABEL = "Open sidebar";

/** The account menu opens beside its trigger, bottom edges aligned, in the expanded sidebar and the rail alike. */
export const SIDEBAR_ACCOUNT_MENU_SIDE = "right";
export const SIDEBAR_ACCOUNT_MENU_ALIGN = "end";

/** Gap between the account trigger and its menu, in pixels. */
export const SIDEBAR_ACCOUNT_MENU_SIDE_OFFSET = 4;

/** A group's flyout opens beside its rail icon, top edges aligned. */
export const SIDEBAR_FLYOUT_SIDE = "right";
export const SIDEBAR_FLYOUT_ALIGN = "start";

/** Gap between a rail icon and its flyout, in pixels: 4px past the rail's edge, since the icon's square ends 12px inside it. */
export const SIDEBAR_FLYOUT_SIDE_OFFSET = 16;

/**
 * In milliseconds. Base UI's safe path blocks pointer events on the other icons, so without this delay the
 * flyout closes and reopens between icons instead of moving to the next one.
 */
export const SIDEBAR_FLYOUT_CLOSE_DELAY = 300;

/** Keeps the flyout this far from the viewport's edges, in pixels. */
export const SIDEBAR_FLYOUT_COLLISION_PADDING = 8;

/**
 * The `sideOffset`, in pixels, for a popup an app opens to the right of a row, such as a disabled row's popover. Rows
 * end 12px inside the frame, expanded and in the rail, so this clears its edge the way the flyout does.
 */
export const SIDEBAR_ROW_POPUP_SIDE_OFFSET = SIDEBAR_FLYOUT_SIDE_OFFSET;

/** Names the workspace switcher's trigger. Its text, the current workspace's name, is its value. */
export const SIDEBAR_WORKSPACE_SWITCHER_LABEL = "Workspace";
/** The search box's accessible name. */
export const SIDEBAR_WORKSPACE_SWITCHER_SEARCH_NAME = "Search workspaces";
/** The hint shown in the empty search box. */
export const SIDEBAR_WORKSPACE_SWITCHER_SEARCH_LABEL = "Search by name or role";
export const SIDEBAR_WORKSPACE_SWITCHER_LIST_LABEL = "Workspaces";
/**
 * In pixels: seven and a half rows with a description under the name, so a longer list shows there's more. The design
 * system's own cap counts its 32px rows.
 */
export const SIDEBAR_WORKSPACE_SWITCHER_LIST_MAX_HEIGHT = 400;
export const SIDEBAR_WORKSPACE_SWITCHER_LOADING_TEXT = "Loading workspaces…";
/** The search row's button, while something is typed. */
export const SIDEBAR_WORKSPACE_SWITCHER_CLEAR_LABEL = "Clear";

/**
 * Expanded, the popup opens below the trigger, start edges aligned. In the rail it opens beside the trigger, top
 * edges aligned, 4px past the frame's edge as the flyout does.
 */
export const SIDEBAR_WORKSPACE_SWITCHER_SIDE_OFFSET = 4;
export const SIDEBAR_WORKSPACE_SWITCHER_RAIL_SIDE = "right";
export const SIDEBAR_WORKSPACE_SWITCHER_RAIL_SIDE_OFFSET =
  SIDEBAR_FLYOUT_SIDE_OFFSET;

/** The avatar's size in pixels, on the trigger and on each row. */
export const SIDEBAR_WORKSPACE_AVATAR_SIZE = 20;
export const SIDEBAR_WORKSPACE_AVATAR_ROW_SIZE = 28;

/** A footer row's height in pixels, a step taller than the sidebar's 32px rows, as the switcher's rows are. */
export const SIDEBAR_WORKSPACE_SWITCHER_FOOTER_ITEM_HEIGHT = 40;
