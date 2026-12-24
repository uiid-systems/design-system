# Switch

> An on/off control for a setting that takes effect right away. It has its label row built in.

```tsx
import { Switch } from "@uiid/design-system";

<Switch label="Enable notifications" />;
```

`Switch` is also exported from `@uiid/forms`. When the value is only committed on submit, use [`Checkbox`](../checkbox/README.md), which has the same label row.

## Examples

### With a label

`label` names the switch and sits beside it, so you don't compose a `Field` yourself.

<!-- example: Default -->

### With a description

`description` adds help text under the label.

<!-- example: WithDescription -->

### Sizes

`size` is `xsmall`, `small`, `medium` (the default) or `large`. Each step sets the track's width and height, and the thumb and its travel follow from those.

<!-- example: Sizes -->

### Colors

`color` takes a palette hue. It fills the checked track, and the thumb takes the hue's paired foreground. An off switch stays neutral.

<!-- example: Colors -->

### Bordered and reversed

`bordered` draws the row as a control surface. `reversed` puts the switch after the label.

<!-- example: Bordered -->

### Disabled and read-only

`disabled` blocks the switch. `readOnly` shows its state without letting it change.

<!-- example: Disabled -->

### Invalid

Give the switch a `name` and a surrounding [`Form`](../form/README.md) puts the matching entry of its `errors` map on it. The error takes the `description`'s place while it shows, and the description comes back once it clears.

<!-- example: Invalid -->

### Controlled

Leave `checked` unset and the switch keeps its own state, starting from `defaultChecked`. Pass `checked` and `onCheckedChange` to drive it yourself.

<!-- example: Controlled -->

### Right to left

Inside a `dir="rtl"` container the row and the thumb's travel mirror.

<!-- example: RightToLeft -->

## Props

| Prop          | Type                                         | Default    | Description                                                                                     |
| ------------- | -------------------------------------------- | ---------- | ----------------------------------------------------------------------------------------------- |
| `label`       | `ReactNode`                                  | none       | The label beside the switch.                                                                    |
| `description` | `ReactNode`                                  | none       | Help text under the label. A form error replaces it while it shows.                             |
| `size`        | `"xsmall" \| "small" \| "medium" \| "large"` | `"medium"` | The control size.                                                                               |
| `color`       | `PaletteColor`, such as `"red"` or `"blue"`  | none       | The palette hue for the checked track.                                                          |
| `bordered`    | `boolean`                                    | `false`    | Draws the row as a control surface.                                                             |
| `reversed`    | `boolean`                                    | `false`    | Puts the switch after the label.                                                                |
| `RootProps`   | `SwitchRootProps`                            | none       | Reaches the switch itself. A top-level prop wins over the same key here.                        |
| `ThumbProps`  | `SwitchThumbProps`                           | none       | Reaches the thumb.                                                                              |
| `FieldProps`  | `SwitchFieldProps`                           | none       | Reaches the row. Takes no `label`, `description`, `size`, `reversed`, `bordered` or `children`. |

Every other prop, including `checked`, `defaultChecked`, `onCheckedChange`, `name`, `disabled` and `readOnly`, goes to the underlying [Base UI Switch](https://base-ui.com/react/components/switch).

`SwitchRoot`, `SwitchThumb` and `SwitchField` are exported too, for building a switch from its parts.

## Accessibility

- **The switch is described by whichever text shows.** Its `aria-describedby` names the error while there is one and the `description` otherwise, alongside any ids you pass yourself.

## Gotchas

- **Validity comes from the surrounding [`Form`](../form/README.md) or [`Field`](../field/README.md).** The switch has no `invalid` prop of its own.
- **`FieldProps.LabelProps` and `FieldProps.DescriptionProps` take no `children`.** Their content is `label` and `description`.
