import type { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import type { CardContainerProps } from "@uiid/cards";
import type { GroupProps } from "@uiid/layout";
import type { PaletteColor } from "@uiid/tokens";
import type { WithLayoutProps, WithStringClassName } from "@uiid/utils";

import type { FieldProps } from "../field/field.types";
import type { InputProps } from "../input/input.types";
import type { SelectMultipleMode } from "../select/select.types";
import type { PopupLayerSize } from "../shared/popup-layer/popup-layer.variants";

/**
 * Palette hue for the colored surface treatment. One hue resolves the input's
 * background, foreground, border, and hover together, and tints the popup that
 * hangs off it.
 */
export type ComboboxColor = PaletteColor;

export type ComboboxRootProps<
  Value,
  Multiple extends SelectMultipleMode = false,
> = BaseCombobox.Root.Props<Value, Multiple>;

/**
 * `size` is omitted and re-added for the same reason it is on `Input`: Base UI's
 * input renders an `<input>`, whose native `size` is the character-width
 * attribute, while `size` here is the system-wide control scale. Intersecting
 * the two would resolve to `never`.
 */
export type ComboboxInputProps = Omit<
  WithStringClassName<BaseCombobox.Input.Props>,
  "size"
> &
  Pick<
    InputProps,
    "FieldProps" | "before" | "after" | "size" | "variant" | "w"
  > &
  Pick<FieldProps, "label" | "description" | "action"> & {
    /**
     * Palette hue applied as a tinted bg/fg/border/hover surface treatment. The
     * input borrows Input's control surface, so it borrows Input's hue classes
     * too rather than declaring its own.
     */
    color?: ComboboxColor;
    /**
     * Props for the input group the part renders around its control row. The
     * group wraps the row alone, not the label, description or error, since
     * Base UI positions the popup against it. `size`, `w` and the row
     * itself are set by the part.
     */
    InputGroupProps?: ComboboxInputGroupSlotProps;
  };
export type ComboboxPortalProps = BaseCombobox.Portal.Props;
export type ComboboxBackdropProps =
  WithStringClassName<BaseCombobox.Backdrop.Props>;
export type ComboboxPositionerProps =
  WithStringClassName<BaseCombobox.Positioner.Props>;
/* Card's container layout props only, as on `SelectPopupProps`. */
export type ComboboxPopupProps = WithLayoutProps<
  WithStringClassName<BaseCombobox.Popup.Props>,
  CardContainerProps
> & {
  /**
   * Palette hue for the popup surface, forwarded to the `Card` the popup
   * renders as. Left undefined, `Card` falls back to its own neutral default.
   */
  color?: ComboboxColor;
};
export type ComboboxListProps = BaseCombobox.List.Props & {
  /** Text size and padding of the rows. Left undefined, rows keep their default look. */
  size?: PopupLayerSize;
};
/**
 * Base UI's Item props, with `value` typed by the combobox's `Value`, plus the
 * row's `label`. Base UI's item renders no text of its own; the label falls
 * back to a `label` on an object value, then to a primitive value itself.
 */
export type ComboboxItemProps<Value = string> = Omit<
  WithStringClassName<BaseCombobox.Item.Props>,
  "value"
> & {
  /** The value this item selects, typed by the combobox's `Value`. */
  value?: Value;
  /**
   * The row's text, for a value that is not its own label. `children` draw the
   * whole row in its place.
   */
  label?: React.ReactNode;
};
/** Base UI's ItemIndicator props, with `keepMounted` on by default. */
export type ComboboxItemIndicatorProps = Omit<
  WithStringClassName<BaseCombobox.ItemIndicator.Props>,
  "keepMounted"
> & {
  /**
   * Keep the indicator in the DOM, hidden, on rows that are not selected, so
   * selecting a row never changes its width.
   * @default true
   */
  keepMounted?: boolean;
};
export type ComboboxEmptyProps =
  WithStringClassName<BaseCombobox.Empty.Props> & {
    /** Text size and padding, matching a list of the same `size`. */
    size?: PopupLayerSize;
  };
export type ComboboxInputGroupProps =
  WithStringClassName<BaseCombobox.InputGroup.Props> &
    Pick<InputProps, "size" | "w">;
/**
 * The `InputGroupProps` slot on the input part and the monolith. The part sets
 * `size`, `w` and the control row on the group itself.
 */
type ComboboxInputGroupSlotProps = Omit<
  ComboboxInputGroupProps,
  "size" | "w" | "children"
>;
export type ComboboxTriggerProps =
  WithStringClassName<BaseCombobox.Trigger.Props>;
export type ComboboxClearProps = WithStringClassName<BaseCombobox.Clear.Props>;
export type ComboboxIconProps = BaseCombobox.Icon.Props;
export type ComboboxStatusProps = BaseCombobox.Status.Props & {
  /** Text size and padding, matching a list of the same `size`. Left undefined, the line has no padding. */
  size?: PopupLayerSize;
  /**
   * Lead the children with a spinner. It is hidden from screen readers, which
   * read the children, so it shows only when there are some.
   */
  loading?: boolean;
};
export type ComboboxGroupProps = BaseCombobox.Group.Props;
export type ComboboxGroupLabelProps = BaseCombobox.GroupLabel.Props;
export type ComboboxValueProps = BaseCombobox.Value.Props;
export type ComboboxChipsProps = WithLayoutProps<
  BaseCombobox.Chips.Props,
  GroupProps
>;
export type ComboboxChipProps = BaseCombobox.Chip.Props;
export type ComboboxChipRemoveProps = BaseCombobox.ChipRemove.Props;

export type ComboboxProps<
  Value = string,
  Multiple extends SelectMultipleMode = false,
> = React.PropsWithChildren<{
  /**
   * Palette hue applied as a tinted surface treatment. Tints the input and the
   * popup together, since the popup is portalled out of the input's subtree and
   * cannot inherit the hue through the DOM.
   */
  color?: ComboboxColor;
  RootProps?: ComboboxRootProps<Value, Multiple>;
  /**
   * Reaches the input part. The keys Combobox sets on the part itself are left
   * out. `after` among them carries the Clear and Trigger buttons; pass
   * trailing content as the top-level `after`, which leads that row.
   */
  InputProps?: Omit<
    ComboboxInputProps,
    | "name"
    | "placeholder"
    | "label"
    | "description"
    | "action"
    | "before"
    | "after"
    | "size"
    | "variant"
    | "w"
    | "color"
    | "disabled"
    | "onFocus"
    | "onBlur"
  >;
  /** Reaches the input group. `size` and `w` are set on Combobox itself. */
  InputGroupProps?: ComboboxInputGroupSlotProps;
  /**
   * Dims the page behind the open list, the way Select and Menu do, so the
   * list is never lost against the content around it.
   *
   * Visual only: the list stays non-modal, so the page still scrolls and a
   * press outside still lands on what it hits. The input stays above the dim.
   * @default true
   */
  backdrop?: boolean;
  PortalProps?: ComboboxPortalProps;
  BackdropProps?: ComboboxBackdropProps;
  PositionerProps?: ComboboxPositionerProps;
  /** Reaches the popup. `color` and the list inside are set by Combobox itself. */
  PopupProps?: Omit<ComboboxPopupProps, "color" | "children">;
  /** Reaches the list. Combobox renders the rows inside it itself, and gives the empty message the same `size`. */
  ListProps?: Omit<ComboboxListProps, "children">;
  /**
   * The items to filter and render, typed by the combobox's `Value` so it can
   * be inferred from them. Readonly, so an `as const` list works. An object
   * value takes `itemToStringLabel` for its text, as in Base UI, unless it has
   * a `label` of its own. Grouped items need the composed parts.
   *
   * An object item can carry `keywords: string[]`: extra text that typing
   * matches and no row shows. A `filter` of your own replaces that match.
   */
  items?: readonly Value[];
}> &
  Omit<ComboboxRootProps<Value, Multiple>, "items"> &
  Pick<
    ComboboxInputProps,
    | "placeholder"
    | "onFocus"
    | "onBlur"
    | "before"
    | "after"
    | "size"
    | "variant"
    | "w"
  > &
  Pick<FieldProps, "label" | "description" | "action">;
