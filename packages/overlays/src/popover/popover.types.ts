import type { Popover as BasePopover } from "@base-ui/react/popover";
import type { CardProps } from "@uiid/cards";
import type { WithStringClassName, WithTriggerChildren } from "@uiid/utils";

import type {
  BackdropCutoutTarget,
  BackdropCutoutTargets,
} from "../shared/backdrop-cutout";

type PopoverCardProps = Pick<
  CardProps,
  "title" | "description" | "action" | "footer"
>;

export type PopoverRootProps = BasePopover.Root.Props;
export type PopoverTriggerProps = WithTriggerChildren<
  WithStringClassName<BasePopover.Trigger.Props>,
  BasePopover.Trigger.State
>;
export type PopoverPortalProps = BasePopover.Portal.Props;
/**
 * One thing the backdrop leaves undimmed: an element, a ref to one, or a CSS
 * selector, which takes every element it matches.
 */
export type PopoverSpotlightTarget = BackdropCutoutTarget;
export type PopoverBackdropProps =
  WithStringClassName<BasePopover.Backdrop.Props> & {
    /**
     * What the backdrop leaves undimmed: an element, a ref, a CSS selector, or
     * a list of them. The backdrop cuts a hole over each, shaped to its
     * corners, and follows it as it moves.
     */
    spotlight?: BackdropCutoutTargets;
  };
export type PopoverPositionerProps =
  WithStringClassName<BasePopover.Positioner.Props>;
export type PopoverPopupProps = Omit<
  WithStringClassName<BasePopover.Popup.Props>,
  "title"
> &
  PopoverCardProps;

export type PopoverProps = React.PropsWithChildren<{
  trigger?: PopoverTriggerProps["children"];
  RootProps?: PopoverRootProps;
  /** Reaches the trigger. Its content is `trigger`. */
  TriggerProps?: Omit<PopoverTriggerProps, "children">;
  PortalProps?: PopoverPortalProps;
  /**
   * Dims the page behind the open popover, so it is never lost against the
   * content around it: lightly by default, and as much as a Dialog does when
   * the popover is `modal`.
   *
   * Visual only: the dim takes no pointer events, so a press outside a
   * non-modal popover still lands on what it hits. `modal` is what blocks
   * presses and locks scroll, and it does not hold focus in the popup.
   * @default true, or false when `TriggerProps.openOnHover` is set
   */
  backdrop?: boolean;
  /**
   * What stays undimmed while the popover is open: an element, a ref, a CSS
   * selector, or a list of them. Use it to point at what the popover is
   * about, as a step in a tour does.
   *
   * Visual only, like the backdrop: a spotlit element takes presses whenever
   * the page does, so not behind a `modal` popover. It does nothing without
   * a backdrop.
   */
  spotlight?: PopoverBackdropProps["spotlight"];
  /** Reaches the backdrop. `spotlight` is set on Popover itself. */
  BackdropProps?: Omit<PopoverBackdropProps, "spotlight">;
  PositionerProps?: PopoverPositionerProps;
  /** Reaches the popup. The card slots and `children` are set on Popover itself. */
  PopupProps?: Omit<
    PopoverPopupProps,
    "title" | "description" | "action" | "footer" | "children"
  >;
}> &
  Pick<PopoverRootProps, "open" | "defaultOpen" | "onOpenChange" | "modal"> &
  PopoverCardProps;
