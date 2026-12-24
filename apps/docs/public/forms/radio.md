# Radio

> One choice in a set where only one can be selected. It has its label row built in, and only works inside a radio group.

```tsx
import { Radio, RadioGroupRoot } from "@uiid/design-system";

<RadioGroupRoot defaultValue="monthly">
  <Radio value="monthly" label="Monthly" />
  <Radio value="yearly" label="Yearly" />
</RadioGroupRoot>;
```

`Radio` is also exported from `@uiid/forms`. When every option is a plain `value` and `label`, pass `items` to [`RadioGroup`](/forms/radio-group.md) instead. Compose `Radio` by hand when each option needs its own `description`, `size` or variant. For options that are independent of each other, use [`Checkbox`](/forms/checkbox.md).

## Examples

### In a group

A radio sits in a `RadioGroupRoot`, which supplies the shared name, the roving focus and the single selection. `value` identifies the radio within the group.

```tsx
export const Default = () => (
  <RadioGroupRoot defaultValue="monthly">
    <Radio value="monthly" label="Monthly" />
    <Radio value="yearly" label="Yearly" />
  </RadioGroupRoot>
);
```

### With a description

`label` and `description` build the row, so you don't compose a `Field` yourself.

```tsx
export const WithDescription = () => (
  <RadioGroupRoot defaultValue="monthly">
    <Radio value="monthly" label="Monthly" description={DESCRIPTION} />
    <Radio
      value="yearly"
      label="Yearly"
      description="Two months free, billed up front."
    />
  </RadioGroupRoot>
);
```

### Sizes

`size` is `xsmall`, `small`, `medium` (the default) or `large`. These are the same steps the other form controls use.

```tsx
export const Sizes = () => (
  <Stack gap={4}>
    {SIZES.map((size) => (
      <RadioGroupRoot key={size} orientation="horizontal" defaultValue="on">
        <Radio value="on" size={size} label={`${size}, selected`} />
        <Radio value="off" size={size} label={size} />
      </RadioGroupRoot>
    ))}
  </Stack>
);
```

### Colors

`color` takes a palette hue. It paints the selected state only, so an unselected radio stays neutral.

```tsx
export const Colors = () => (
  <Stack gap={4}>
    {PALETTE_HUES.map((color) => (
      <RadioGroupRoot key={color} orientation="horizontal" defaultValue="on">
        <Radio value="on" color={color} label={color} />
        <Radio value="off" color={color} label="unselected" />
      </RadioGroupRoot>
    ))}
  </Stack>
);
```

### Bordered and reversed

`bordered` draws the row as a control surface. `reversed` puts the dot after the label.

```tsx
export const Bordered = () => (
  <Stack gap={4}>
    <RadioGroupRoot defaultValue="monthly">
      <Radio bordered value="monthly" label="Monthly" />
      <Radio bordered value="yearly" label="Yearly" />
    </RadioGroupRoot>
    <RadioGroupRoot defaultValue="monthly">
      <Radio bordered reversed value="monthly" label="Monthly" />
      <Radio bordered reversed value="yearly" label="Yearly" />
    </RadioGroupRoot>
  </Stack>
);
```

### Hidden indicator

`hideIndicator` hides the dot from sight. It stays in the accessibility tree, so the row still reads and toggles as a radio.

```tsx
export const HideIndicator = () => (
  <RadioGroupRoot defaultValue="monthly">
    <Radio bordered hideIndicator value="monthly" label="Monthly" />
    <Radio bordered hideIndicator value="yearly" label="Yearly" />
  </RadioGroupRoot>
);
```

### Disabled

`disabled` on one radio blocks that option and leaves the rest of the group usable.

```tsx
export const Disabled = () => (
  <RadioGroupRoot defaultValue="monthly">
    <Radio value="monthly" label="Monthly" />
    <Radio value="yearly" label="Yearly" disabled />
  </RadioGroupRoot>
);
```

### Nothing selected

A group with no `defaultValue` or `value` starts with no radio selected.

```tsx
export const Unselected = () => (
  <RadioGroupRoot>
    <Radio value="monthly" label="Monthly" />
    <Radio value="yearly" label="Yearly" />
  </RadioGroupRoot>
);
```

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

- **Selection lives on the group, not the radio.** Set `value`, `defaultValue` and `onValueChange` on `RadioGroupRoot` or [`RadioGroup`](/forms/radio-group.md).
- **An error takes the description's place.** Radio sits in the same field row as [`Checkbox`](/forms/checkbox.md), and the row shows an error where the `description` was while the error lasts.
- **`FieldProps.LabelProps` and `FieldProps.DescriptionProps` take no `children`.** Their content is `label` and `description`.
- **Radio shares Checkbox's control styles.** It paints with the checkbox surface instead of a copy of it, so the two look alike at every `size`.
