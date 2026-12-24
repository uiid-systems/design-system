import type { AppNavId, AppResolvedNav, AppResolvedNode } from "@/nav";
import type { SidebarBadgeProps } from "@/navigation/sidebar";

export type SidebarGroupNode = Extract<AppResolvedNode, { type: "group" }>;
export type SidebarPageNode = Extract<AppResolvedNode, { type: "page" }>;
export type SidebarLinkNode = Extract<
  AppResolvedNode,
  { type: "page" | "external" }
>;

/** A badge per node, keyed by its id. */
export type SidebarBadges = Partial<Record<AppNavId, SidebarBadgeProps>>;

export type SidebarProviderProps = React.PropsWithChildren<{
  panels: AppResolvedNav;
}>;

export type SidebarProps = {
  /** The resolved tree, from the server. */
  panels: AppResolvedNav;
  /** The site's name, beside the logo. */
  title: string;
  badges?: SidebarBadges;
};

export type SidebarHeaderProps = React.PropsWithChildren<
  Pick<SidebarProps, "title">
>;
