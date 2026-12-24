import type { GroupProps, StackProps } from "@uiid/design-system";

export type ShellFrameProps = StackProps & {
  /** Sits above the sidebar and the page, across the full width of the window. */
  banner?: React.ReactNode;
};
export type ShellBodyProps = StackProps & Pick<ShellFrameProps, "banner">;
export type ShellPageProps = StackProps;
export type ShellBarProps = GroupProps;
export type ShellBannerProps = GroupProps & {
  /**
   * Has a screen reader interrupt what it is reading when the banner appears. Only for something the user must act on
   * at once, such as an outage or a session about to end.
   */
  urgent?: boolean;
};
