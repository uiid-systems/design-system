import type { BreadcrumbsProps as UiidBreadcrumbsProps } from "@uiid/design-system";

import type { AppResolvedNav } from "@/nav";

/** The UIID Breadcrumbs' props, less the two this component fills in itself. */
export type BreadcrumbsProps = Omit<
  UiidBreadcrumbsProps,
  "items" | "linkAs"
> & {
  /** The resolved nav tree, from the server. */
  panels: AppResolvedNav;
};
