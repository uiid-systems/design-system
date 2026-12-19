import type { Select as BaseSelect } from "@base-ui/react/select";
import type { CardContainerProps } from "@uiid/cards";
import type { Icon } from "@uiid/icons";
import type { PaletteColor } from "@uiid/tokens";
import type {
  SizingProps,
  WithLayoutProps,
  WithStringClassName,
} from "@uiid/utils";

import type { FieldProps } from "../field/field.types";
import type { InputVariants } from "../input/input.types";
import type { FieldSlotProps } from "../shared/field-slot.types";

/** Shared type for single/multiple select mode. Used by Combobox. */
export type SelectMultipleMode = true | false | undefined;

/**
 * Palette hue for the colored surface treatment. One hue resolves the trigger's
 * background, foreground, border, and hover together, and tints the popup that
 * hangs off it.
 */
export type SelectColor = PaletteColor;

/**
 * Base UI's Item props, with `value` typed by the select's `Value` and `label`
 * required. `label` is what the trigger shows and what typeahead matches, so a
 * row always has text even when `children` draws something else.
 */
export type SelectItemProps<Value = string> = Omit<
  WithStringClassName<BaseSelect.Item.Props>,
  "value" | "label" | "children"
> & {
  /** A unique value that identifies this item, typed by the select's `Value`. */
  value: Value;
  /** The row's text, shown in the trigger once the item is selected. */
  label: string;
  /**
   * Secondary line, stacked under the label. A node, matching the `ListItem`
   * underneath — the string it used to be narrowed to bought nothing.
   */
  description?: React.ReactNode;
  icon?: Icon;
  /**
   * Draws the row in place of the `icon` / `label` / `description` block, for
   * rows that need an element rather than two strings. `label` stays required
   * and keeps its other two jobs — it is what the trigger shows and what
   * typeahead matches — so a row can render anything without the closed select
   * losing its text. Mirrors Base UI, which splits the same three jobs across
   * `children`, `label`, and Root's `items`.
   */
  children?: React.ReactNode;
};

export type SelectRootProps<
  Value = string,
  Multiple extends SelectMultipleMode = false,
> = BaseSelect.Root.Props<Value, Multiple>;
export type SelectTriggerProps = WithStringClassName<BaseSelect.Trigger.Props> &
  Pick<InputVariants, "variant" | "size"> &
  Pick<SizingProps, "w"> & {
    before?: React.ReactNode;
    after?: React.ReactNode;
    /**
     * Palette hue applied as a tinted bg/fg/border/hover surface treatment. The
     * trigger borrows Input's control surface, so it borrows Input's hue
     * classes too rather than declaring its own.
     */
    color?: SelectColor;
  };
export type SelectPortalProps = BaseSelect.Portal.Props;
export type SelectBackdropProps =
  WithStringClassName<BaseSelect.Backdrop.Props>;
export type SelectPositionerProps =
  WithStringClassName<BaseSelect.Positioner.Props>;
/*
 * The popup takes the layout props `Card` spreads onto its container, not its
 * content slots (`title`, `footer`, ...): it is a surface for the list alone.
 */
export type SelectPopupProps = WithLayoutProps<
  WithStringClassName<BaseSelect.Popup.Props>,
  CardContainerProps
> & {
  /**
   * Palette hue for the popup surface, forwarded to the `Card` the popup
   * renders as. Left undefined, `Card` falls back to its own neutral default.
   */
  color?: SelectColor;
};
export type SelectListProps = BaseSelect.List.Props;
export type SelectGroupProps = BaseSelect.Group.Props;
export type SelectGroupLabelProps = BaseSelect.GroupLabel.Props;
export type SelectSeparatorProps =
  WithStringClassName<BaseSelect.Separator.Props>;
export type SelectValueProps = WithStringClassName<BaseSelect.Value.Props> &
  Pick<InputVariants, "size">;
export type SelectIconProps = WithStringClassName<BaseSelect.Icon.Props>;

export type SelectProps<
  Value = string,
  Multiple extends SelectMultipleMode = false,
> = React.PropsWithChildren<{
  placeholder?: string;
  before?: React.ReactNode;
  after?: React.ReactNode;
  /**
   * Palette hue applied as a tinted surface treatment. Tints the trigger and
   * the popup together, since the popup is portalled out of the trigger's
   * subtree and cannot inherit the hue through the DOM.
   */
  color?: SelectColor;
  /**
   * The rows to render, typed by the select's `Value`. Readonly, so an
   * `as const` list works. `key` is left out: Select keys the rows itself.
   */
  items?: readonly Omit<SelectItemProps<Value>, "key">[];
  /**
   * Dims the page behind the open popup, the way a dialog or drawer does, so an
   * open menu is never lost against the content around it.
   *
   * Visual only: Base UI's Root is already `modal` by default, so page scroll
   * is locked and outside pointers are blocked whether or not this is drawn.
   * Pass `false` for a select that should sit quietly in a dense form.
   * @default true
   */
  backdrop?: boolean;
  RootProps?: SelectRootProps<Value, Multiple>;
  /** Reaches the trigger. The keys Select sets on the trigger itself are left out. */
  TriggerProps?: Omit<
    SelectTriggerProps,
    "size" | "w" | "variant" | "color" | "before" | "after" | "children"
  >;
  PortalProps?: SelectPortalProps;
  BackdropProps?: SelectBackdropProps;
  PositionerProps?: SelectPositionerProps;
  /** Reaches the popup. `color` and the list inside are set by Select itself. */
  PopupProps?: Omit<SelectPopupProps, "color" | "children">;
  /** Reaches the list. Select renders the rows inside it itself. */
  ListProps?: Omit<SelectListProps, "children">;
  /** Reaches the value. `size` and `placeholder` are set on Select itself. */
  ValueProps?: Omit<SelectValueProps, "size" | "placeholder">;
  /** Reaches the Field around the select. The keys Select hands to Field itself are left out. */
  FieldProps?: FieldSlotProps<"name" | "required" | "disabled" | "size" | "w">;
  IconProps?: SelectIconProps;
}> &
  /*
   * Root's own `items` also takes a record or groups, which this list does not
   * render; the monolith's `items` above replaces it. `RootProps.items` still
   * reaches Root untouched.
   */
  Omit<SelectRootProps<Value, Multiple>, "items"> &
  Pick<FieldProps, "label" | "description" | "action"> &
  InputVariants &
  Pick<SizingProps, "w">;
