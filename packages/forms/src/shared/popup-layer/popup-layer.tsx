"use client";

import { Combobox as BasePopupLayer } from "@base-ui/react/combobox";
import type { Combobox as BasePopupLayerTypes } from "@base-ui/react/combobox";
import type { CardContainerProps } from "@uiid/cards";
import { LoadingSpinnerIcon } from "@uiid/icons/loading-spinner";
import { Group } from "@uiid/layout";
import { List, ListItem } from "@uiid/lists";
import { Text } from "@uiid/typography";
import {
  cx,
  isRenderable,
  type WithLayoutProps,
  type WithStringClassName,
} from "@uiid/utils";

import { resolveItemLabel } from "../item-utils";
import {
  popupLayerCard,
  popupLayerGroupLabel,
  popupLayerListClassName,
  popupLayerPopupClassName,
  type PopupLayerCardOptions,
} from "./popup-layer-card";
import {
  popupLayerSizeVariants,
  type PopupLayerSize,
} from "./popup-layer.variants";

import styles from "./popup-layer.module.css";

/**
 * The popup tree Combobox and Autocomplete both render: portal → positioner →
 * popup → list → item, plus the empty state.
 *
 * Base UI ships a single implementation for both. `Autocomplete.Popup` *is*
 * `Combobox.Popup` — the same object — and of the 21 parts the two namespaces
 * share, only `Root` and `Value` differ. Rendering them from one namespace here
 * is therefore not a shortcut; it is what upstream already does.
 * `popup-layer.test.tsx` asserts that identity so a future Base UI release that
 * forks the two fails loudly instead of silently drifting.
 *
 * This layer is deliberately neutral: neither Combobox nor Autocomplete owns
 * it, so neither component depends on its sibling. Each keeps its own public
 * wrappers, prop types, and `data-slot` values, and passes its slot name in.
 */

type WithSlot<T> = T & {
  /** The consuming component's `data-slot` value, e.g. `"combobox-popup"`. */
  slot: string;
};

type WithSize<T> = T & {
  /** Text and row padding. Left undefined, the part keeps its unsized look. */
  size?: PopupLayerSize;
};

export const PopupLayerPortal = ({
  slot,
  children,
  ...props
}: WithSlot<BasePopupLayerTypes.Portal.Props>) => {
  return (
    <BasePopupLayer.Portal data-slot={slot} {...props}>
      {children}
    </BasePopupLayer.Portal>
  );
};
PopupLayerPortal.displayName = "PopupLayerPortal";

export const PopupLayerBackdrop = ({
  slot,
  className,
  ...props
}: WithSlot<WithStringClassName<BasePopupLayerTypes.Backdrop.Props>>) => {
  return (
    <BasePopupLayer.Backdrop
      data-slot={slot}
      className={cx(styles["popup-layer-backdrop"], className)}
      {...props}
    />
  );
};
PopupLayerBackdrop.displayName = "PopupLayerBackdrop";

export const PopupLayerPositioner = ({
  slot,
  className,
  sideOffset = 4,
  children,
  ...props
}: WithSlot<WithStringClassName<BasePopupLayerTypes.Positioner.Props>>) => {
  return (
    <BasePopupLayer.Positioner
      data-slot={slot}
      className={cx(styles["popup-layer-positioner"], className)}
      sideOffset={sideOffset}
      {...props}
    >
      {children}
    </BasePopupLayer.Positioner>
  );
};
PopupLayerPositioner.displayName = "PopupLayerPositioner";

/** Renders the surface every picker popup shares (`popupLayerCard`). */
export const PopupLayerPopup = ({
  slot,
  className,
  color,
  p,
  gap,
  w,
  children,
  ...props
}: WithSlot<
  WithLayoutProps<
    WithStringClassName<BasePopupLayerTypes.Popup.Props>,
    CardContainerProps
  >
> &
  Pick<PopupLayerCardOptions, "color">) => {
  return (
    <BasePopupLayer.Popup
      data-slot={slot}
      render={popupLayerCard({ color, p, gap, w })}
      className={cx(popupLayerPopupClassName, className)}
      {...props}
    >
      {children}
    </BasePopupLayer.Popup>
  );
};
PopupLayerPopup.displayName = "PopupLayerPopup";

export const PopupLayerList = ({
  slot,
  size,
  children,
  ...props
}: WithSize<WithSlot<BasePopupLayerTypes.List.Props>>) => {
  return (
    <BasePopupLayer.List
      data-slot={slot}
      render={
        <List
          w="full"
          className={cx(
            popupLayerListClassName,
            popupLayerSizeVariants({ size }),
          )}
        />
      }
      {...props}
    >
      {children}
    </BasePopupLayer.List>
  );
};
PopupLayerList.displayName = "PopupLayerList";

export const PopupLayerItem = ({
  slot,
  value,
  label,
  className,
  children,
  render,
  ...props
}: WithSlot<WithStringClassName<BasePopupLayerTypes.Item.Props>> & {
  /**
   * The row's text. Falls back to a `label` on an object value, then to the
   * value itself when it is a primitive, never to `String(object)`.
   */
  label?: React.ReactNode;
}) => {
  return (
    <BasePopupLayer.Item
      data-slot={slot}
      value={value}
      className={cx(styles["popup-layer-item"], className)}
      {...props}
      // A consumer-supplied `render` wins; the ListItem treatment is only the
      // default. Previously this was spread last and silently discarded it.
      render={
        render ??
        ((renderProps) => (
          <ListItem
            render={<div />}
            w="full"
            label={label ?? resolveItemLabel(value)}
            {...renderProps}
          />
        ))
      }
    >
      {children}
    </BasePopupLayer.Item>
  );
};
PopupLayerItem.displayName = "PopupLayerItem";

/**
 * Only omitted children take the default message. `null` is a caller asking for
 * no message, while the list is still loading for example, and leaves the live
 * region mounted and empty.
 */
export const PopupLayerEmpty = ({
  slot,
  size,
  className,
  children,
  ...props
}: WithSize<
  WithSlot<WithStringClassName<BasePopupLayerTypes.Empty.Props>>
>) => {
  return (
    <BasePopupLayer.Empty
      data-slot={slot}
      className={cx(
        styles["popup-layer-empty"],
        popupLayerSizeVariants({ size }),
        className,
      )}
      {...props}
    >
      {children === undefined ? <Text>No results found.</Text> : children}
    </BasePopupLayer.Empty>
  );
};
PopupLayerEmpty.displayName = "PopupLayerEmpty";

export const PopupLayerGroup = ({
  slot,
  children,
  ...props
}: WithSlot<BasePopupLayerTypes.Group.Props>) => {
  return (
    <BasePopupLayer.Group data-slot={slot} {...props}>
      {children}
    </BasePopupLayer.Group>
  );
};
PopupLayerGroup.displayName = "PopupLayerGroup";

/** Wears the shared group-label treatment (`popupLayerGroupLabel`). */
export const PopupLayerGroupLabel = ({
  slot,
  children,
  ...props
}: WithSlot<BasePopupLayerTypes.GroupLabel.Props>) => {
  return (
    <BasePopupLayer.GroupLabel
      data-slot={slot}
      render={popupLayerGroupLabel()}
      {...props}
    >
      {children}
    </BasePopupLayer.GroupLabel>
  );
};
PopupLayerGroupLabel.displayName = "PopupLayerGroupLabel";

/**
 * The spinner goes inside the region rather than changing what it renders as:
 * swapping the root would remount it, and a screen reader misses a change that
 * arrives with a new live region. It needs text beside it, so a status with no
 * children stays mounted and shows nothing, loading or not.
 */
export const PopupLayerStatus = ({
  slot,
  size,
  loading = false,
  children,
  ...props
}: WithSize<WithSlot<BasePopupLayerTypes.Status.Props>> & {
  /** Lead the children with a spinner. */
  loading?: boolean;
}) => {
  return (
    <BasePopupLayer.Status
      data-slot={slot}
      render={
        <Text
          className={cx(
            popupLayerSizeVariants({ size }),
            size && styles["popup-layer-status-sized"],
          )}
        />
      }
      {...props}
    >
      {loading && isRenderable(children) ? (
        <Group render={<span />} gap={2} ay="center">
          <LoadingSpinnerIcon data-slot={`${slot}-spinner`} aria-hidden />
          <Text>{children}</Text>
        </Group>
      ) : (
        children
      )}
    </BasePopupLayer.Status>
  );
};
PopupLayerStatus.displayName = "PopupLayerStatus";
