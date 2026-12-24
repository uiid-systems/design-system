import {
  FileIcon,
  GaugeIcon,
  HistoryIcon,
  HouseIcon,
  LayersIcon,
  LayoutGridIcon,
  ListIcon,
  MousePointerClickIcon,
  RectangleHorizontalIcon,
  ScrollTextIcon,
  TextCursorInputIcon,
  TypeIcon,
} from "@uiid/icons";

import type { APP_NAV, AppNavId } from "@/nav";
import type { SidebarIcon } from "@/navigation/sidebar";

/** The rows the collapsed sidebar shows: each panel's own children. */
type TopLevelNavId = (typeof APP_NAV)[number]["children"][number]["id"];

/**
 * The icon for each top-level row and group, keyed by node id. Every one needs
 * an icon, since the collapsed sidebar shows nothing else, so a new group
 * without one fails the typecheck. Sub-items have none.
 */
const SIDEBAR_ICONS: Record<TopLevelNavId, SidebarIcon> = {
  home: HouseIcon,
  changelog: HistoryIcon,
  layout: LayoutGridIcon,
  typography: TypeIcon,
  markdown: ScrollTextIcon,
  buttons: MousePointerClickIcon,
  lists: ListIcon,
  cards: RectangleHorizontalIcon,
  indicators: GaugeIcon,
  overlays: LayersIcon,
  forms: TextCursorInputIcon,
};

/** A node below the top level is never shown as an icon, and gets a plain page. */
export const sidebarIcon = (id: AppNavId): SidebarIcon =>
  (SIDEBAR_ICONS as Partial<Record<AppNavId, SidebarIcon>>)[id] ?? FileIcon;
