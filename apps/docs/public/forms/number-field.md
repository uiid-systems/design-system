# Number Field

> A numeric input with stepper buttons on either side. It steps from the keyboard, formats the number for the locale, and gives the value back as a `number`.

```tsx
import { NumberField } from "@uiid/design-system";

<NumberField label="Quantity" defaultValue={1} min={1} />;
```

`NumberField` is also exported from `@uiid/forms`. For free text, use [`Input`](/forms/input.md). To pick a value by dragging, use [`Slider`](/forms/slider.md).

## Examples

### With a label

`label` and `description` put a label above the control and help text below it, so you don't compose a [`Field`](/forms/field.md) yourself.

```tsx
export const WithLabel = () => (
  <NumberField label="Quantity" description={DESCRIPTION} defaultValue={1} />
);
```

### Sizes

`size` is `xsmall`, `small`, `medium` (the default) or `large`. It sizes the stepper buttons and the input together.

```tsx
export const Sizes = () => (
  <Stack gap={4} ax="start">
    {SIZES.map((size) => (
      <NumberField key={size} size={size} label={size} defaultValue={1} />
    ))}
  </Stack>
);
```

### Colors

`color` takes a palette hue. The hue goes on the whole cluster, so the stepper buttons and the input between them read as one field.

```tsx
export const Colors = () => (
  <Stack gap={4} ax="start">
    {PALETTE_HUES.map((color) => (
      <NumberField key={color} color={color} label={color} defaultValue={1} />
    ))}
  </Stack>
);
```

### Min and max

`min` and `max` bound the range. A stepper button disables itself when the value can't go further.

```tsx
export const MinMax = () => (
  <NumberField
    label="Seats"
    description="Between 1 and 8."
    min={1}
    max={8}
    defaultValue={1}
  />
);
```

### Steps

`step` sets the increment. `largeStep` applies while Shift is held and `smallStep` while Alt is held. `snapOnStep` rounds the value to the step grid.

```tsx
export const Steps = () => (
  <Stack gap={4} ax="start">
    <NumberField label="Step of 5" step={5} defaultValue={0} />
    <NumberField
      label="Shift for 10, alt for 0.1"
      step={1}
      largeStep={10}
      smallStep={0.1}
      defaultValue={0}
    />
    <NumberField
      label="Snapped to the step"
      step={25}
      snapOnStep
      defaultValue={0}
    />
  </Stack>
);
```

### Formatting

`format` takes `Intl.NumberFormat` options. Currency, percent and units all work.

```tsx
export const Format = () => (
  <Stack gap={4} ax="start">
    <NumberField
      label="Price"
      format={{ style: "currency", currency: "USD" }}
      defaultValue={19.99}
      step={0.01}
    />
    <NumberField
      label="Completion"
      format={{ style: "percent" }}
      defaultValue={0.65}
      step={0.05}
    />
    <NumberField
      label="Weight"
      format={{ style: "unit", unit: "kilogram" }}
      defaultValue={5}
    />
  </Stack>
);
```

### Placeholder

`placeholder` shows in the input while it has no value.

```tsx
export const Placeholder = () => (
  <NumberField label="Quantity" placeholder="0" />
);
```

### Required

`required` marks the label and the input.

```tsx
export const Required = () => <NumberField label="Quantity" required />;
```

### Disabled and read-only

`disabled` blocks the input and both stepper buttons. `readOnly` shows the value without letting it change.

```tsx
export const Disabled = () => (
  <Stack gap={4} ax="start">
    <NumberField label="Disabled" disabled defaultValue={1} />
    <NumberField label="Read only" readOnly defaultValue={1} />
  </Stack>
);
```

### Invalid

Give the field a `name` and a surrounding [`Form`](/forms/form.md) puts the matching entry of its `errors` map on it. The error replaces the `description` while it shows.

```tsx
export const Invalid = () => (
  <Form errors={{ quantity: ERROR }}>
    <NumberField name="quantity" label="Quantity" defaultValue={0} />
  </Form>
);
```

### Controlled

Leave `value` unset and the field keeps its own state, starting from `defaultValue`. Pass `value` and `onValueChange` to drive it yourself. The value is a `number`, or `null` when the input is empty.

```tsx
export const Controlled = () => {
  const [value, setValue] = useState<number | null>(2);

  return (
    <Stack gap={3} ax="start">
      <NumberField label="Quantity" value={value} onValueChange={setValue} />
      <Text size={-1} emphasis="muted">
        Value: {value ?? "—"}
      </Text>
    </Stack>
  );
};
```

### Scrub area

Build the field from its parts to add a scrub area. Dragging the label changes the value, which is faster than stepping for coarse adjustments.

```tsx
export const WithScrubArea = () => (
  <NumberFieldRoot defaultValue={50} min={0} max={100}>
    <Stack gap={3} ax="start">
      <NumberFieldScrubArea>
        <Text size={-1}>Opacity</Text>
        <NumberFieldScrubAreaCursor />
      </NumberFieldScrubArea>
      <NumberFieldGroup>
        <NumberFieldDecrement />
        <NumberFieldInput />
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </Stack>
  </NumberFieldRoot>
);
```

### Change and commit

`onValueChange` fires on every keystroke and on every step of a scrub or wheel drag. `onValueCommitted` fires once the interaction settles: on blur after typing, or on pointer release after a scrub or a stepper press. Drag the label or type a few digits to see the two counts diverge.

```tsx
export const Committed = () => {
  const [value, setValue] = useState<number | null>(50);
  const [changes, setChanges] = useState(0);
  const [commits, setCommits] = useState(0);

  return (
    <Stack gap={3} ax="start">
      <NumberFieldRoot
        min={0}
        max={100}
        value={value}
        onValueChange={(next) => {
          setValue(next);
          setChanges((count) => count + 1);
        }}
        onValueCommitted={() => setCommits((count) => count + 1)}
      >
        <Stack gap={3} ax="start">
          <NumberFieldScrubArea>
            <Text size={-1}>Opacity</Text>
            <NumberFieldScrubAreaCursor />
          </NumberFieldScrubArea>
          <NumberFieldGroup>
            <NumberFieldDecrement />
            <NumberFieldInput />
            <NumberFieldIncrement />
          </NumberFieldGroup>
        </Stack>
      </NumberFieldRoot>
      <Text size={-1} emphasis="muted" family="mono">
        onValueChange ×{changes} · onValueCommitted ×{commits}
      </Text>
    </Stack>
  );
};
```

## Props

| Prop               | Type                                         | Default    | Description                                                                                                                            |
| ------------------ | -------------------------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `label`            | `ReactNode`                                  | none       | The label above the control.                                                                                                           |
| `description`      | `ReactNode`                                  | none       | Help text below the control. A form error replaces it while it shows.                                                                  |
| `action`           | `ReactNode`                                  | none       | Content for the field's action slot, passed to [`Field`](/forms/field.md).                                                             |
| `placeholder`      | `string`                                     | none       | Shown in the input while it is empty.                                                                                                  |
| `size`             | `"xsmall" \| "small" \| "medium" \| "large"` | `"medium"` | The control size, for the steppers and the input together.                                                                             |
| `color`            | `PaletteColor`, such as `"red"` or `"blue"`  | none       | The palette hue for the whole cluster.                                                                                                 |
| `onValueChange`    | `(value, eventDetails) => void`              | none       | Fires on every keystroke and every step of a scrub or wheel drag.                                                                      |
| `onValueCommitted` | `(value, eventDetails) => void`              | none       | Fires once the interaction settles. Use it for work that writes or fetches.                                                            |
| `RootProps`        | `NumberFieldRootProps`                       | none       | Reaches the root. A top-level prop wins over the same key here.                                                                        |
| `GroupProps`       | `NumberFieldGroupProps`                      | none       | Reaches the group. Takes no `size`, `color` or `children`.                                                                             |
| `DecrementProps`   | `NumberFieldDecrementProps`                  | none       | Reaches the decrement button. Takes no `disabled`.                                                                                     |
| `IncrementProps`   | `NumberFieldIncrementProps`                  | none       | Reaches the increment button. Takes no `disabled`.                                                                                     |
| `InputProps`       | `NumberFieldInputProps`                      | none       | Reaches the input. Takes no `size`, `color`, `placeholder` or `required`.                                                              |
| `FieldProps`       | `FieldProps`                                 | none       | Reaches the Field around the control. Takes no `name`, `required`, `disabled`, `size`, `label`, `description`, `action` or `children`. |

Every other prop, including `value`, `defaultValue`, `min`, `max`, `step`, `largeStep`, `smallStep`, `snapOnStep`, `format`, `name`, `required`, `disabled` and `readOnly`, goes to the underlying [Base UI Number Field](https://base-ui.com/react/components/number-field) root.

## Composition

Each part is exported, so you can lay the field out yourself, as the scrub area example does.

| Part                         | What it is                                                                |
| ---------------------------- | ------------------------------------------------------------------------- |
| `NumberFieldRoot`            | Holds the state and takes the value props. Renders no control of its own. |
| `NumberFieldGroup`           | The row the controls sit in. Takes `size` and `color`.                    |
| `NumberFieldDecrement`       | The button that steps down.                                               |
| `NumberFieldInput`           | The input. Takes `size` and `color`.                                      |
| `NumberFieldIncrement`       | The button that steps up.                                                 |
| `NumberFieldScrubArea`       | An area that changes the value when dragged.                              |
| `NumberFieldScrubAreaCursor` | The cursor shown while scrubbing.                                         |

`NumberFieldGroup` renders a `Group`, so it and `GroupProps` take its layout props (`gap`, `p`, `ax`, `ay` and the rest) alongside Base UI's.

## Gotchas

- **Pick the change handler by what it costs.** `onValueChange` suits cheap per-step work, such as mirroring the value into local state or moving a preview. Put anything that writes, fetches or navigates on `onValueCommitted`, or you get a round trip per character.
- **Don't derive `value` from expensive work.** If `value` only updates when that work resolves, the field lags what was typed or dragged and looks broken. Keep the value in local state and report on commit.
- **`size` is the control size,** not the native character-width attribute. This is the same exception [`Input`](/forms/input.md) makes.
- **Set `disabled` on NumberField itself.** `DecrementProps` and `IncrementProps` don't take it.
- **A `render` of your own on the group replaces the `Group`.** Layout props passed beside it then reach your element as plain attributes.
