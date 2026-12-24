# Radio

> One choice in a set where only one can be selected. It has its label row built in, and only works inside a radio group.

```tsx
import { Radio, RadioGroupRoot } from "@uiid/design-system";

<RadioGroupRoot defaultValue="monthly">
  <Radio value="monthly" label="Monthly" />
  <Radio value="yearly" label="Yearly" />
</RadioGroupRoot>;
```

`Radio` is also exported from `@uiid/forms`. When every option is a plain `value` and `label`, pass `items` to [`RadioGroup`](../radio-group/README.md) instead. Compose `Radio` by hand when each option needs its own `description`, `size` or variant. For options that are independent of each other, use [`Checkbox`](../checkbox/README.md).

## Examples

### In a group

A radio sits in a `RadioGroupRoot`, which supplies the shared name, the roving focus and the single selection. `value` identifies the radio within the group.

<!-- example: Default -->

### With a description

`label` and `description` build the row, so you don't compose a `Field` yourself.

<!-- example: WithDescription -->

### Sizes

`size` is `xsmall`, `small`, `medium` (the default) or `large`. These are the same steps the other form controls use.

<!-- example: Sizes -->

### Colors

`color` takes a palette hue. It paints the selected state only, so an unselected radio stays neutral.

<!-- example: Colors -->

### Bordered and reversed

`bordered` draws the row as a control surface. `reversed` puts the dot after the label.

<!-- example: Bordered -->

### Hidden indicator

`hideIndicator` hides the dot from sight. It stays in the accessibility tree, so the row still reads and toggles as a radio.

<!-- example: HideIndicator -->

### Disabled

`disabled` on one radio blocks that option and leaves the rest of the group usable.

<!-- example: Disabled -->

### Nothing selected

A group with no `defaultValue` or `value` starts with no radio selected.

<!-- example: Unselected -->

## Props

| Prop             | Type                                         | Default    | Description                                                             |
| ---------------- | -------------------------------------------- | ---------- | ----------------------------------------------------------------------- |
| `value`          | `any`                                        | required   | Identifies the radio within its group.                                  |
| `label`          | `ReactNode`                                  | none       | The label beside the dot.                                               |
| `description`    | `ReactNode`                                  | none       | Help text under the label. A form error replaces it while it shows.     |
| `size`           | `"xsmall" \| "small" \| "medium" \| "large"` | `"medium"` | The control size.                                                       |
| `color`          | `PaletteColor`, such as `"red"` or `"blue"`  | none       | The palette hue for the selected dot.                                   |
| `bordered`       | `boolean`                                    | `false`    | Draws the row as a control surface.                                     |
| `reversed`       | `boolean`                                    | `false`    | Puts the dot after the label.                                           |
| `hideIndicator`  | `boolean`                                    | `false`    | Hides the dot visually and keeps it in the accessibility tree.          |
| `IndicatorProps` | `RadioIndicatorProps`                        | none       | Reaches the dot.                                                        |
| `FieldProps`     | `FieldRowProps`                              | none       | Reaches the row. Takes no `label`, `description`, `size` or `children`. |

Every other prop, including `disabled`, goes to the underlying [Base UI Radio](https://base-ui.com/react/components/radio).

`RadioRoot` and `RadioIndicator` are exported too, for a radio without the label row.

## Gotchas

- **Selection lives on the group, not the radio.** Set `value`, `defaultValue` and `onValueChange` on `RadioGroupRoot` or [`RadioGroup`](../radio-group/README.md).
- **An error takes the description's place.** Radio sits in the same field row as [`Checkbox`](../checkbox/README.md), and the row shows an error where the `description` was while the error lasts.
- **`FieldProps.LabelProps` and `FieldProps.DescriptionProps` take no `children`.** Their content is `label` and `description`.
- **Radio shares Checkbox's control styles.** It paints with the checkbox surface instead of a copy of it, so the two look alike at every `size`.
