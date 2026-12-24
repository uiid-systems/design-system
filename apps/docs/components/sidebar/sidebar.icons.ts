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

import type { AppNavId } from "@/nav";
import type { SidebarIcon } from "@/navigation/sidebar";

/** The icon for each top-level row and group, keyed by node id. Sub-items have none. */
const SIDEBAR_ICONS: Partial<Record<AppNavId, SidebarIcon>> = {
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

/** The collapsed sidebar shows only icons, so a node without one gets a plain page. */
export const sidebarIcon = (id: AppNavId): SidebarIcon =>
  SIDEBAR_ICONS[id] ?? FileIcon;
