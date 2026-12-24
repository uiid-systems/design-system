import { Box, Separator } from "@uiid/design-system";

import type { SidebarAccountMenuSeparatorProps } from "../sidebar.types";

/** A halftone line between the account menu's items. The design system's `Separator` is Base UI's, which `Menu` takes as is. */
export const SidebarAccountMenuSeparator = ({
  className,
}: SidebarAccountMenuSeparatorProps) => (
  <Separator
    data-slot="sidebar-account-menu-separator"
    render={<Box my={1} />}

    className={className}
  />
);
SidebarAccountMenuSeparator.displayName = "SidebarAccountMenuSeparator";
