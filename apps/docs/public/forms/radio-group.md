# Radio Group

> A set of radios under one label, where exactly one value can be selected at a time.

```tsx
import { RadioGroup } from "@uiid/design-system";

<RadioGroup
  label="Shipping speed"
  items={[
    { value: "standard", label: "Standard" },
    { value: "express", label: "Express" },
  ]}
/>;
```

`RadioGroup` is also exported from `@uiid/forms`. For options that can be picked together, use [`CheckboxGroup`](/forms/checkbox-group.md). For a long list, use [`Select`](/forms/select.md). For a compact segmented picker with no label row, use [`ToggleGroup`](/forms/toggle-group.md).

## Examples

### Items

`items` is the list of options. Each entry has a `value`, a `label` and optionally `disabled`. A radio group starts with nothing selected unless you give it a `defaultValue` or `value`.

```tsx
export const Default = () => <RadioGroup items={ITEMS} />;
```

### With a label

`label` and `description` name the whole group.

```tsx
export const WithLabel = () => (
  <RadioGroup label={LABEL} description={DESCRIPTION} items={ITEMS} />
);
```

### Horizontal

`orientation` is `vertical` (the default) or `horizontal`.

```tsx
export const Horizontal = () => (
  <RadioGroup orientation="horizontal" items={ITEMS} />
);
```

### Sizes

`size` scales every radio and its row together. The steps are `xsmall`, `small`, `medium` and `large`, the same ones Input and Button use.

```tsx
export const Sizes = () => (
  <Stack gap={6}>
    {SIZES.map((size) => (
      <RadioGroup
        key={size}
        size={size}
        orientation="horizontal"
        items={ITEMS}
        defaultValue="standard"
      />
    ))}
  </Stack>
);
```

### Bordered and reversed

`bordered` draws every row as a control surface. `reversed` puts every dot after its label.

```tsx
export const Bordered = () => (
  <Stack gap={6}>
    <RadioGroup bordered items={ITEMS} />
    <RadioGroup bordered reversed orientation="horizontal" items={ITEMS} />
  </Stack>
);
```

### Full width

`w="full"` stretches the group across its container. A horizontal group shares the width evenly between its rows. A vertical group stretches each row across it, and a `bordered` frame follows the row to the edge.

```tsx
export const Fullwidth = () => (
  <Stack gap={6} w="full">
    <RadioGroup w="full" orientation="horizontal" items={ITEMS} />
    <RadioGroup
      w="full"
      bordered
      orientation="horizontal"
      items={ITEMS}
      defaultValue="standard"
    />
    <RadioGroup w="full" bordered items={ITEMS} defaultValue="standard" />
  </Stack>
);
```

### Hidden indicators

`hideIndicators` hides the dots from sight. They stay in the accessibility tree, so each row still reads and toggles as a radio.

```tsx
export const HideIndicators = () => (
  <RadioGroup bordered hideIndicators orientation="horizontal" items={ITEMS} />
);
```

### Required

`required` marks the label and makes a choice mandatory before the form submits.

```tsx
export const Required = () => (
  <RadioGroup required label={LABEL} items={ITEMS} />
);
```

### Disabled

`disabled` on the group disables every radio. To disable one option, set `disabled` on its entry in `items`.

```tsx
export const Disabled = () => (
  <RadioGroup disabled label={LABEL} items={ITEMS} defaultValue="standard" />
);
```

### Invalid

Give the group a `name` and a surrounding [`Form`](/forms/form.md) puts the matching entry of its `errors` map on it.

```tsx
export const Invalid = () => (
  <Form errors={{ shipping: ERROR }}>
    <RadioGroup name="shipping" label={LABEL} items={ITEMS} />
  </Form>
);
```

### Controlled

Leave `value` unset and the group keeps its own state, starting from `defaultValue`. Pass `value` and `onValueChange` to drive it yourself.

```tsx
export const Controlled = () => {
  const [value, setValue] = useState("standard");

  return (
    <Stack gap={3}>
      <RadioGroup
        label={LABEL}
        items={ITEMS}
        value={value}
        onValueChange={(next) => setValue(String(next))}
      />
      <Text size={-1} emphasis="muted">
        Selected: {value}
      </Text>
    </Stack>
  );
};
```

### Composed radios

Leave out `items` and pass [`Radio`](/forms/radio.md) children instead. Each radio can then carry its own description or variant.

```tsx
export const Composed = () => (
  <RadioGroup label={LABEL} defaultValue="standard">
    <Radio
      bordered
      value="standard"
      label="Standard"
      description="Arrives in 3–5 business days."
    />
    <Radio
      bordered
      value="express"
      label="Express"
      description="Arrives the next business day."
    />
  </RadioGroup>
);
```

## Props

| Prop             | Type                                                     | Default      | Description                                                                                                                                                                                                |
| ---------------- | -------------------------------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `items`          | `{ value: string; label: string; disabled?: boolean }[]` | none         | The options. Leave it out and pass `Radio` children to compose them yourself.                                                                                                                              |
| `label`          | `ReactNode`                                              | none         | The label for the whole group.                                                                                                                                                                             |
| `description`    | `ReactNode`                                              | none         | Help text for the group. A form error replaces it while it shows.                                                                                                                                          |
| `action`         | `ReactNode`                                              | none         | Content for the field's action slot, passed to [`Field`](/forms/field.md).                                                                                                                                 |
| `orientation`    | `"vertical" \| "horizontal"`                             | `"vertical"` | The direction the radios are laid out in.                                                                                                                                                                  |
| `w`              | `number \| "full" \| "screen" \| null`                   | none         | The group's width. `"full"` stretches it across its container.                                                                                                                                             |
| `gap`            | spacing step                                             | `2`          | The space between radios.                                                                                                                                                                                  |
| `size`           | `"xsmall" \| "small" \| "medium" \| "large"`             | `"medium"`   | The control size of every radio and of the group's label.                                                                                                                                                  |
| `color`          | `PaletteColor`, such as `"red"` or `"blue"`              | none         | The palette hue for the selected dot.                                                                                                                                                                      |
| `bordered`       | `boolean`                                                | `false`      | Draws every row as a control surface.                                                                                                                                                                      |
| `reversed`       | `boolean`                                                | `false`      | Puts every dot after its label.                                                                                                                                                                            |
| `hideIndicators` | `boolean`                                                | `false`      | Hides the dots visually and keeps them in the accessibility tree.                                                                                                                                          |
| `required`       | `boolean`                                                | `false`      | Marks the label and requires a choice.                                                                                                                                                                     |
| `disabled`       | `boolean`                                                | `false`      | Disables every radio.                                                                                                                                                                                      |
| `RadioProps`     | `Partial<RadioProps>`                                    | none         | Reaches every radio rendered from `items`, for anything the group doesn't set itself. Takes no `hideIndicator`, `size`, `bordered`, `reversed`, `color`, `IndicatorProps`, `value`, `label` or `disabled`. |
| `IndicatorProps` | `RadioIndicatorProps`                                    | none         | Reaches every radio's dot.                                                                                                                                                                                 |
| `FieldProps`     | `FieldProps`                                             | none         | Reaches the Field around the group. Takes no `name`, `required`, `disabled`, `w`, `size`, `label`, `description`, `action` or `children`.                                                                  |

Every other prop, including `name`, `value`, `defaultValue` and `onValueChange`, goes to the underlying [Base UI Radio Group](https://base-ui.com/react/components/radio-group).

`RadioGroupRoot` is exported too. It is the group without the label, description and `items`, and takes `orientation`, `w`, `gap` and the other layout props.

## Layout

The group lays its radios out in a `Stack`, or in a `Group` when `orientation="horizontal"`. It takes their layout props (`gap`, `p`, `m` and the rest) alongside Base UI's. It does not take the alignment axes (`ax`, `ay`) or `direction`, which `orientation` and `w` decide. The radios sit `gap={2}` apart by default.

## Gotchas

- **`RadioProps`, `size`, `bordered`, `reversed`, `color` and `hideIndicators` only reach radios rendered from `items`.** With children, set those props on each `Radio`.
- **A `render` of your own replaces the `Stack` or `Group`.** Layout props passed beside it then reach your element as plain attributes.
