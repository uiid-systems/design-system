import {
  CodeIcon,
  CompassIcon,
  FileIcon,
  GaugeIcon,
  HandIcon,
  HistoryIcon,
  HouseIcon,
  LayersIcon,
  LayoutGridIcon,
  ListIcon,
  MousePointerClickIcon,
  RectangleHorizontalIcon,
  ScrollTextIcon,
  SparklesIcon,
  TableIcon,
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
  buttons: MousePointerClickIcon,
  forms: TextCursorInputIcon,
  cards: RectangleHorizontalIcon,
  lists: ListIcon,
  tables: TableIcon,
  indicators: GaugeIcon,
  navigation: CompassIcon,
  overlays: LayersIcon,
  interactive: HandIcon,
  code: CodeIcon,
  markdown: ScrollTextIcon,
  ai: SparklesIcon,
};

/** A node below the top level is never shown as an icon, and gets a plain page. */
export const sidebarIcon = (id: AppNavId): SidebarIcon =>
  (SIDEBAR_ICONS as Partial<Record<AppNavId, SidebarIcon>>)[id] ?? FileIcon;
