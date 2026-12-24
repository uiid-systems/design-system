import type { Autocomplete as BaseAutocomplete } from "@base-ui/react/autocomplete";
import type { CardContainerProps } from "@uiid/cards";
import type { PaletteColor } from "@uiid/tokens";
import type { WithLayoutProps, WithStringClassName } from "@uiid/utils";

import type { FieldProps } from "../field/field.types";
import type { InputProps } from "../input/input.types";

/**
 * Palette hue for the colored surface treatment. One hue resolves the input's
 * background, foreground, border, and hover together, and tints the popup that
 * hangs off it.
 */
export type AutocompleteColor = PaletteColor;

export type AutocompleteRootProps<Value = string> =
  BaseAutocomplete.Root.Props<Value>;
/**
 * `size` is omitted and re-added for the same reason it is on `Input`: Base UI's
 * input renders an `<input>`, whose native `size` is the character-width
 * attribute, while `size` here is the system-wide control scale. Intersecting
 * the two would resolve to `never`.
 */
export type AutocompleteInputProps = Omit<
  WithStringClassName<BaseAutocomplete.Input.Props>,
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
    color?: AutocompleteColor;
    /**
     * Props for the input group the part renders around its control row. The
     * group wraps the row alone, not the label, description or error, since
     * Base UI positions the popup against it. `size`, `w` and the row
     * itself are set by the part.
     */
    InputGroupProps?: AutocompleteInputGroupSlotProps;
  };
export type AutocompletePortalProps = BaseAutocomplete.Portal.Props;
export type AutocompleteBackdropProps =
  WithStringClassName<BaseAutocomplete.Backdrop.Props>;
export type AutocompletePositionerProps =
  WithStringClassName<BaseAutocomplete.Positioner.Props>;
/* Card's container layout props only, as on `SelectPopupProps`. */
export type AutocompletePopupProps = WithLayoutProps<
  WithStringClassName<BaseAutocomplete.Popup.Props>,
  CardContainerProps
> & {
  /**
   * Palette hue for the popup surface, forwarded to the `Card` the popup
   * renders as. Left undefined, `Card` falls back to its own neutral default.
   */
  color?: AutocompleteColor;
};
export type AutocompleteListProps = BaseAutocomplete.List.Props;
/**
 * Base UI's Item props, with `value` typed by the autocomplete's `Value`, plus
 * the row's `label`. Base UI's item renders no text of its own; the label falls
 * back to a `label` on an object value, then to a primitive value itself.
 */
export type AutocompleteItemProps<Value = string> = Omit<
  WithStringClassName<BaseAutocomplete.Item.Props>,
  "value"
> & {
  /** The item's value, typed by the autocomplete's `Value`. */
  value?: Value;
  /** The row's text, for a value that is not its own label. */
  label?: React.ReactNode;
};
export type AutocompleteEmptyProps =
  WithStringClassName<BaseAutocomplete.Empty.Props>;
export type AutocompleteInputGroupProps =
  WithStringClassName<BaseAutocomplete.InputGroup.Props> &
    Pick<InputProps, "size" | "w">;
/**
 * The `InputGroupProps` slot on the input part and the monolith. The part sets
 * `size`, `w` and the control row on the group itself.
 */
type AutocompleteInputGroupSlotProps = Omit<
  AutocompleteInputGroupProps,
  "size" | "w" | "children"
>;
export type AutocompleteTriggerProps =
  WithStringClassName<BaseAutocomplete.Trigger.Props>;
export type AutocompleteClearProps =
  WithStringClassName<BaseAutocomplete.Clear.Props>;
export type AutocompleteIconProps = BaseAutocomplete.Icon.Props;
export type AutocompleteStatusProps = BaseAutocomplete.Status.Props & {
  /**
   * Lead the children with a spinner. It is hidden from screen readers, which
   * read the children, so it shows only when there are some.
   */
  loading?: boolean;
};
export type AutocompleteGroupProps = BaseAutocomplete.Group.Props;
export type AutocompleteGroupLabelProps = BaseAutocomplete.GroupLabel.Props;
export type AutocompleteValueProps = BaseAutocomplete.Value.Props;

export type AutocompleteProps<Value = string> = {
  /**
   * Palette hue applied as a tinted surface treatment. Tints the input and the
   * popup together, since the popup is portalled out of the input's subtree and
   * cannot inherit the hue through the DOM.
   */
  color?: AutocompleteColor;
  RootProps?: AutocompleteRootProps<Value>;
  /** Reaches the input part. The keys Autocomplete sets on the part itself are left out. */
  InputProps?: Omit<
    AutocompleteInputProps,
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
    | "required"
    | "onFocus"
    | "onBlur"
  >;
  /** Reaches the input group. `size` and `w` are set on Autocomplete itself. */
  InputGroupProps?: AutocompleteInputGroupSlotProps;
  /**
   * Dims the page behind the open list, the way Select and Menu do, so the
   * list is never lost against the content around it.
   *
   * Visual only: the list stays non-modal, so the page still scrolls and a
   * press outside still lands on what it hits. The input stays above the dim.
   * @default true
   */
  backdrop?: boolean;
  PortalProps?: AutocompletePortalProps;
  BackdropProps?: AutocompleteBackdropProps;
  PositionerProps?: AutocompletePositionerProps;
  /** Reaches the popup. `color` and the list inside are set by Autocomplete itself. */
  PopupProps?: Omit<AutocompletePopupProps, "color" | "children">;
  /** Reaches the list. Autocomplete renders the rows inside it itself. */
  ListProps?: Omit<AutocompleteListProps, "children">;
  /**
   * The items to filter and render, typed by the autocomplete's `Value` so it
   * can be inferred from them. Readonly, so an `as const` list works. An object
   * value takes `itemToStringValue` for its text, as in Base UI, unless it has
   * a `label` of its own. Grouped items need the composed parts.
   */
  items?: readonly Value[];
} & Omit<AutocompleteRootProps<Value>, "items"> &
  Pick<
    AutocompleteInputProps,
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
