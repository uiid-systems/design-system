import type { Switch } from "@base-ui/react/switch";
import type { GroupProps } from "@uiid/layout";
import type { PaletteColor } from "@uiid/tokens";
import type { VariantProps, WithStringClassName } from "@uiid/utils";

import type { CheckboxVariants } from "../checkbox/checkbox.types";
import type { FieldProps, FieldRowProps } from "../field/field.types";
import type { switchVariants } from "./switch.variants";

/**
 * `reversed` and `bordered` are the shared field-row treatments, so they come
 * from Checkbox — the component that owns those styles. `size` is Switch's own
 * axis: a track scales differently from a box.
 */
export type SwitchVariants = Pick<CheckboxVariants, "reversed" | "bordered"> &
  VariantProps<typeof switchVariants>;

/**
 * Palette hue for the checked track. One hue resolves the filled surface and
 * the thumb that rides on it together.
 */
export type SwitchColor = PaletteColor;

/**
 * No `Omit<…, "color">` here, unlike Button and Card. Those wrap a native
 * element and inherit React's `color` attribute; Base UI's props do not —
 * `BaseUIComponentProps` already omits `color` (alongside `className` and
 * `style`) before a component ever extends it. So the hue is declared
 * additively, and an `Omit` would be a no-op dressed up as a guard.
 */
export type SwitchRootProps = WithStringClassName<Switch.Root.Props> &
  Pick<SwitchVariants, "size"> & {
    /**
     * Palette hue applied as a solid fill on the checked track, with the thumb
     * taking the paired foreground. Unchecked stays on the shade scale.
     */
    color?: SwitchColor;
  };
export type SwitchThumbProps = WithStringClassName<Switch.Thumb.Props>;

export type SwitchFieldProps = GroupProps &
  Pick<SwitchVariants, "reversed" | "bordered" | "size"> &
  Pick<FieldProps, "label" | "description"> &
  Pick<FieldRowProps, "LabelProps" | "DescriptionProps" | "ErrorProps">;

export type SwitchProps = SwitchRootProps & {
  RootProps?: SwitchRootProps;
  ThumbProps?: SwitchThumbProps;
  /** Reaches the row. The keys Switch hands to the row itself, and the control it holds, are left out. */
  FieldProps?: Omit<
    SwitchFieldProps,
    "label" | "description" | "size" | "reversed" | "bordered" | "children"
  >;
} & Pick<FieldProps, "label" | "description" | "disabled"> &
  Pick<SwitchFieldProps, "reversed" | "bordered" | "size">;
