# Checkbox

> A single on/off box with its label row built in. Pass a label and a description and it renders a full field row. Pass neither and it renders only the box.

```tsx
import { Checkbox } from "@uiid/design-system";

<Checkbox label="Email me about product updates" />;
```

`Checkbox` is also exported from `@uiid/forms`. Use it for one independent option. For a set of related options, use [`CheckboxGroup`](/forms/checkbox-group.md).

## Examples

### Label

`label` puts text beside the box, so you don't compose a `Field` by hand.

```tsx
export const Default = () => <Checkbox label={LABEL} />;
```

### Description

`description` adds a second line under the label.

```tsx
export const WithDescription = () => (
  <Checkbox label={LABEL} description={DESCRIPTION} />
);
```

### Sizes

`size` is `xsmall`, `small`, `medium` (the default) or `large`. These are the same steps the other form controls use.

```tsx
export const Sizes = () => (
  <Stack gap={4}>
    {SIZES.map((size) => (
      <Checkbox key={size} size={size} label={size} />
    ))}
  </Stack>
);
```

### Colors

`color` takes a palette hue. The hue fills the checked box only, so an unchecked box stays neutral.

```tsx
export const Colors = () => (
  <Stack gap={4}>
    {PALETTE_HUES.map((color) => (
      <Checkbox key={color} color={color} defaultChecked label={color} />
    ))}
  </Stack>
);
```

### Bordered and reversed

`bordered` draws the row as a control surface. `reversed` puts the box after the label.

```tsx
export const Bordered = () => (
  <Stack gap={4}>
    <Checkbox bordered label={LABEL} />
    <Checkbox bordered reversed label={LABEL} />
    <Checkbox bordered label={LABEL} description={DESCRIPTION} />
  </Stack>
);
```

### Hidden indicator

`hideIndicator` hides the box from sight. It stays in the accessibility tree, so the row still reads and toggles as a checkbox.

```tsx
export const HideIndicator = () => (
  <Checkbox bordered hideIndicator label={LABEL} />
);
```

### Indeterminate

`indeterminate` shows a partial selection. Use it for a "select all" box above a list where only some children are checked.

```tsx
export const Indeterminate = () => (
  <Checkbox indeterminate defaultChecked label="Select all" />
);
```

### Required

`required` marks the checkbox as required.

```tsx
export const Required = () => <Checkbox required label="I accept the terms" />;
```

### Disabled and read-only

`disabled` and `readOnly` both stop the box from changing.

```tsx
export const Disabled = () => (
  <Stack gap={4}>
    <Checkbox disabled label="Disabled" />
    <Checkbox disabled defaultChecked label="Disabled and checked" />
    <Checkbox readOnly defaultChecked label="Read only" />
  </Stack>
);
```

### Invalid

Validity comes from the surrounding [`Form`](/forms/form.md) or [`Field`](/forms/field.md). Give the checkbox a `name` and a `Form` publishes the matching entry of its `errors` map onto it. The error takes the description's place while it shows, and the description comes back once it clears.

```tsx
export const Invalid = () => (
  <Form errors={{ terms: ERROR }}>
    <Checkbox name="terms" label="I accept the terms" />
  </Form>
);
```

### Controlled

Pass `checked` and `onCheckedChange` to drive the box yourself.

```tsx
export const Controlled = () => {
  const [checked, setChecked] = useState(false);

  return (
    <Stack gap={3}>
      <Checkbox label={LABEL} checked={checked} onCheckedChange={setChecked} />
      <Text size={-1} emphasis="muted">
        {checked ? "Subscribed" : "Not subscribed"}
      </Text>
    </Stack>
  );
};
```

### Uncontrolled

Leave `checked` unset and the box runs itself. `defaultChecked` sets where it starts.

```tsx
export const Uncontrolled = () => <Checkbox defaultChecked label={LABEL} />;
```

## Props

| Prop             | Type                                         | Default    | Description                                                                         |
| ---------------- | -------------------------------------------- | ---------- | ----------------------------------------------------------------------------------- |
| `label`          | `ReactNode`                                  | none       | The text beside the box.                                                            |
| `description`    | `ReactNode`                                  | none       | A second line under the label. An error replaces it while it shows.                 |
| `size`           | `"xsmall" \| "small" \| "medium" \| "large"` | `"medium"` | The control size.                                                                   |
| `color`          | `PaletteColor`, such as `"red"` or `"blue"`  | none       | The palette hue of the checked box.                                                 |
| `bordered`       | `boolean`                                    | `false`    | Draws the row as a control surface.                                                 |
| `reversed`       | `boolean`                                    | `false`    | Puts the box after the label.                                                       |
| `indeterminate`  | `boolean`                                    | `false`    | Shows a partial selection.                                                          |
| `hideIndicator`  | `boolean`                                    | `false`    | Hides the box visually and keeps it in the accessibility tree.                      |
| `FieldProps`     | `object`                                     | none       | Props for the row. It also takes `LabelProps`, `DescriptionProps` and `ErrorProps`. |
| `IndicatorProps` | `object`                                     | none       | Props for the indicator inside the box.                                             |

Every other prop, such as `name`, `checked`, `onCheckedChange`, `required`, `disabled` and `readOnly`, goes to the underlying [Base UI Checkbox](https://base-ui.com/react/components/checkbox).

## Gotchas

- `FieldProps` and `IndicatorProps` are for when a top-level prop isn't expressive enough. `FieldProps` takes no `label`, `description`, `size`, `reversed` or `bordered`, which are set on Checkbox itself, and no `children`, since the row holds the checkbox. `IndicatorProps` takes no `indeterminate` for the same reason.
- `LabelProps` and `DescriptionProps` inside `FieldProps` take no `children`. Their content is `label` and `description`.
