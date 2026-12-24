import { Badge, Status } from "@uiid/design-system";

import { SIDEBAR_BADGE_MAX_COUNT } from "../sidebar.constants";
import type { SidebarBadgeProps } from "../sidebar.types";

import styles from "../sidebar.module.css";

type SidebarBadgeGlyphProps = Omit<SidebarBadgeProps, "description"> & {
  className?: string;
  /** Names the glyph. Without one it's hidden, and the row it sits in reads the description. */
  label?: string;
};

// oxlint-disable-next-line react/only-export-components -- kept beside the glyph it decides for, as in the page shell this is copied from
export const sidebarBadgeShows = ({
  count = 0,
  alert = false,
  indicator = false,
}: Omit<SidebarBadgeProps, "description">) => indicator || alert || count > 0;

export const SidebarBadgeGlyph = ({
  count = 0,
  alert = false,
  indicator = false,
  className,
  label,
}: SidebarBadgeGlyphProps) => {
  const a11y = label
    ? { role: "img", "aria-label": label }
    : { "aria-hidden": true };

  return indicator ? (
    <Status
      render={<span />}
      data-slot="sidebar-badge"
      data-variant="indicator"
      color="red"
      size="small"
      className={className}
      {...a11y}
    />
  ) : (
    <Badge
      render={<span />}
      data-slot="sidebar-badge"
      data-variant={alert ? "alert" : "count"}
      variant="solid"
      color="red"
      size="small"
      family="mono"
      className={className}
      {...a11y}
    >
      {alert
        ? "!"
        : count > SIDEBAR_BADGE_MAX_COUNT
          ? `${SIDEBAR_BADGE_MAX_COUNT}+`
          : count}
    </Badge>
  );
};
SidebarBadgeGlyph.displayName = "SidebarBadgeGlyph";

/** A short label after a name, such as a workspace's plan. A span, since it sits inside trigger buttons. */
export const SidebarLabelBadge = ({
  label,
  slot,
}: {
  label: string;
  slot: string;
}) => (
  <Badge
    render={<span />}
    data-slot={slot}
    color="blue"
    size="small"
    className={styles["sidebar-label-badge"]}
  >
    {label}
  </Badge>
);
SidebarLabelBadge.displayName = "SidebarLabelBadge";

/** A count, a "!" or a dot that names itself, for use outside an item. An item takes `badge` instead. */
export const SidebarBadge = ({ description, ...badge }: SidebarBadgeProps) =>
  sidebarBadgeShows(badge) ? (
    <SidebarBadgeGlyph {...badge} label={description} />
  ) : null;
SidebarBadge.displayName = "SidebarBadge";
