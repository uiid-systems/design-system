# Switch

> An on/off control for a setting that takes effect right away. It has its label row built in.

```tsx
import { Switch } from "@uiid/design-system";

<Switch label="Enable notifications" />;
```

`Switch` is also exported from `@uiid/forms`. When the value is only committed on submit, use [`Checkbox`](/forms/checkbox.md), which has the same label row.

## Examples

### With a label

`label` names the switch and sits beside it, so you don't compose a `Field` yourself.

```tsx
export const Default = () => <Switch label={LABEL} />;
```

### With a description

`description` adds help text under the label.

```tsx
export const WithDescription = () => (
  <Switch label={LABEL} description={DESCRIPTION} />
);
```

### Sizes

`size` is `xsmall`, `small`, `medium` (the default) or `large`. Each step sets the track's width and height, and the thumb and its travel follow from those.

```tsx
export const Sizes = () => (
  <Stack gap={4}>
    {SIZES.map((size) => (
      <Switch key={size} size={size} label={size} defaultChecked />
    ))}
  </Stack>
);
```

### Colors

`color` takes a palette hue. It fills the checked track, and the thumb takes the hue's paired foreground. An off switch stays neutral.

```tsx
export const Colors = () => (
  <Stack gap={4}>
    {PALETTE_HUES.map((color) => (
      <Switch key={color} color={color} defaultChecked label={color} />
    ))}
  </Stack>
);
```

### Bordered and reversed

`bordered` draws the row as a control surface. `reversed` puts the switch after the label.

```tsx
export const Bordered = () => (
  <Stack gap={4}>
    <Switch bordered label={LABEL} />
    <Switch bordered reversed label={LABEL} />
    <Switch bordered label={LABEL} description={DESCRIPTION} />
  </Stack>
);
```

### Disabled and read-only

`disabled` blocks the switch. `readOnly` shows its state without letting it change.

```tsx
export const Disabled = () => (
  <Stack gap={4}>
    <Switch disabled label="Disabled" />
    <Switch disabled defaultChecked label="Disabled and on" />
    <Switch readOnly defaultChecked label="Read only" />
  </Stack>
);
```

### Invalid

Give the switch a `name` and a surrounding [`Form`](/forms/form.md) puts the matching entry of its `errors` map on it. The error takes the `description`'s place while it shows, and the description comes back once it clears.

```tsx
export const Invalid = () => (
  <Form errors={{ notifications: ERROR }}>
    <Switch name="notifications" label={LABEL} />
  </Form>
);
```

### Controlled

Leave `checked` unset and the switch keeps its own state, starting from `defaultChecked`. Pass `checked` and `onCheckedChange` to drive it yourself.

```tsx
export const Controlled = () => {
  const [checked, setChecked] = useState(false);

  return (
    <Stack gap={3}>
      <Switch label={LABEL} checked={checked} onCheckedChange={setChecked} />
      <Text size={-1} emphasis="muted">
        Notifications are {checked ? "on" : "off"}
      </Text>
    </Stack>
  );
};
```

### Right to left

Inside a `dir="rtl"` container the row and the thumb's travel mirror.

```tsx
export const RightToLeft = () => (
  <Stack gap={3} dir="rtl">
    <Switch label={LABEL} />
    <Switch defaultChecked label={LABEL} />
  </Stack>
);
```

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

- **Validity comes from the surrounding [`Form`](/forms/form.md) or [`Field`](/forms/field.md).** The switch has no `invalid` prop of its own.
- **`FieldProps.LabelProps` and `FieldProps.DescriptionProps` take no `children`.** Their content is `label` and `description`.
