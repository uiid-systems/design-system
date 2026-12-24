# Field

> The label, description, action and error around a form control. Every control in the forms package is built on it, and any control you wrap in one takes part in validation.

```tsx
import { Field, InputControl } from "@uiid/design-system";

<Field label="Email" description="We'll never share this with anyone.">
  <InputControl placeholder="you@example.com" />
</Field>;
```

`Field` is also exported from `@uiid/forms`. Most controls, such as [`Input`](/forms/input.md), take `label` and `description` themselves and build their own Field. Use Field directly for a control that doesn't, or to share one label across several controls.

## Examples

### Label

`label` takes any node. It renders inside a `<label>`, so stick to inline content.

```tsx
export const Default = () => (
  <Field label="Email">
    <InputControl placeholder="you@example.com" />
  </Field>
);
```

### Description

`description` takes any node and renders inside a `<span>` beneath the control.

```tsx
export const WithDescription = () => (
  <Field label="Email" description={DESCRIPTION}>
    <InputControl placeholder="you@example.com" />
  </Field>
);
```

### Sizes

`size` scales the label, description and error, and tightens the gap between them to match. Every control forwards its own `size`, so `<Input size="small" label="Email" />` already reads as one piece.

```tsx
export const Sizes = () => (
  <Stack gap={6}>
    {SIZES.map((size) => (
      <Input
        key={size}
        size={size}
        label={size}
        description={DESCRIPTION}
        placeholder="you@example.com"
      />
    ))}
  </Stack>
);
```

### Required

`required` marks the label and reaches the control inside.

```tsx
export const Required = () => (
  <Field label="Email" required>
    <InputControl placeholder="you@example.com" />
  </Field>
);
```

### Hint

`FieldHint` is ready-made content for `action`: a quiet `text` aside, with an optional `icon` before it. It is static, with nothing to hover or open, so longer guidance belongs in `description`.

```tsx
export const WithHint = () => (
  <Stack gap={6}>
    <Field label="Email" action={<FieldHint text="Optional" />}>
      <InputControl placeholder="you@example.com" />
    </Field>
    <Field label="Email" action={<FieldHint icon={InfoIcon} text="Optional" />}>
      <InputControl placeholder="you@example.com" />
    </Field>
  </Stack>
);
```

### Action

`action` puts any node at the end of the label row, including a button. An action taller than the label row, such as an `xsmall` button, grows the row. This example keeps its Reset button rendered and only disables it, so the row height never changes under the pointer.

```tsx
export const WithAction = () => {
  const [channel, setChannel] = useState<string | null>(null);

  return (
    <Select
      label="Channel"
      placeholder="Any"
      items={CHANNELS}
      value={channel}
      onValueChange={(value) => setChannel(value)}
      action={
        <Button
          size="xsmall"
          variant="ghost"
          disabled={!channel}
          onClick={() => setChannel(null)}
        >
          Reset
        </Button>
      }
    />
  );
};
```

### Validation

`validate` runs against the control's value. Return the message, or `null` when the value passes. `validationMode` decides when it runs.

```tsx
export const Validate = () => (
  <Field
    label="Username"
    description="At least three letters or numbers."
    validationMode="onChange"
    validate={(value) =>
      /^[a-z0-9]{3,}$/i.test(String(value ?? ""))
        ? null
        : "Use at least three letters or numbers"
    }
  >
    <InputControl placeholder="uiid" />
  </Field>
);
```

### Error in place of the description

While the field is invalid, the message replaces the `description` beneath the control. The description comes back once the error clears. With no description, the error takes the same slot.

```tsx
export const ErrorReplacesDescription = () => (
  <Form errors={{ invalid: ERROR }}>
    <Stack gap={8}>
      <Field name="valid" label="Valid" description="We never share it.">
        <InputControl defaultValue="you@example.com" />
      </Field>
      <Field name="invalid" label="Invalid" description="We never share it.">
        <InputControl defaultValue="not-an-email" />
      </Field>
    </Stack>
  </Form>
);
```

### Errors from a form

Give the field a `name` and a surrounding [`Form`](/forms/form.md) publishes the matching entry of its `errors` map onto it. A server response takes the same path.

```tsx
export const Invalid = () => (
  <Form errors={{ email: ERROR }}>
    <Field name="email" label="Email">
      <InputControl defaultValue="not-an-email" />
    </Field>
  </Form>
);
```

### Disabled

`disabled` reaches the control, not just the label.

```tsx
export const Disabled = () => (
  <Field label="Email" description={DESCRIPTION} disabled>
    <InputControl placeholder="you@example.com" />
  </Field>
);
```

### Bare

A field with no label, action or description paints nothing and adds no layout. The control sits exactly where it would alone, and still takes part in the field's validation.

```tsx
export const Bare = () => (
  <Field>
    <InputControl placeholder="you@example.com" />
  </Field>
);
```

### One label over several controls

The field supplies the shared label and the inputs keep their own `name`s.

```tsx
export const Grouped = () => (
  <Field label="Full name" description="As it appears on your ID.">
    <Group gap={2} evenly w="full">
      <Input name="first-name" placeholder="First" />
      <Input name="last-name" placeholder="Last" />
    </Group>
  </Field>
);
```

### Any control

Every control in the package composes into a Field, so the label, description and error look the same across control types.

```tsx
export const AnyControl = () => (
  <Stack gap={8}>
    <Field label="Text" description={DESCRIPTION}>
      <Input placeholder="Type something" />
    </Field>
    <Field label="Select" description={DESCRIPTION}>
      <Select items={MOCK_SELECT_ITEMS} />
    </Field>
    <Field label="Number" description={DESCRIPTION}>
      <NumberField defaultValue={1} />
    </Field>
    <Field label="Range" description={DESCRIPTION}>
      <Slider defaultValue={40} />
    </Field>
    <Field label="Radio group" description={DESCRIPTION}>
      <RadioGroup bordered orientation="horizontal" items={CHANNELS} />
    </Field>
    <Field label="Checkbox group" description={DESCRIPTION}>
      <CheckboxGroup bordered orientation="horizontal" items={CHANNELS} />
    </Field>
    <Field label="Switch" description={DESCRIPTION}>
      <Switch bordered label="Enabled" />
    </Field>
    <Field label="Long form" description={DESCRIPTION}>
      <Textarea placeholder="Type something" rows={3} />
    </Field>
  </Stack>
);
```

## Props

| Prop               | Type                                         | Default    | Description                                                       |
| ------------------ | -------------------------------------------- | ---------- | ----------------------------------------------------------------- |
| `label`            | `ReactNode`                                  | none       | The label above the control.                                      |
| `description`      | `ReactNode`                                  | none       | Text beneath the control. An error replaces it while it shows.    |
| `action`           | `ReactNode`                                  | none       | Content at the end of the label row.                              |
| `size`             | `"xsmall" \| "small" \| "medium" \| "large"` | `"medium"` | The size of the label, description and error.                     |
| `required`         | `boolean`                                    | `false`    | Marks the label and makes the control inside required.            |
| `w`                | `number \| "full" \| "screen"`               | none       | A width in px, or the container's width.                          |
| `RootProps`        | `FieldRootProps`                             | none       | Props for the root. A top-level prop wins over the same key here. |
| `LabelProps`       | `object`                                     | none       | Props for the label. Takes no `required` or `children`.           |
| `DescriptionProps` | `object`                                     | none       | Props for the description. Takes no `children`.                   |
| `ErrorProps`       | `FieldErrorProps`                            | none       | Props for the error, including `match` and `children`.            |
| `ActionProps`      | `FieldActionProps`                           | none       | Props for the action container. Its `children` win over `action`. |

Field also takes the margin and padding props (`m`, `mx`, `p`, `px` and so on) and `gap`. Every other prop, such as `name`, `disabled`, `invalid`, `validate` and `validationMode`, goes to the underlying [Base UI Field](https://base-ui.com/react/components/field).

### FieldHint

| Prop   | Type     | Default | Description                    |
| ------ | -------- | ------- | ------------------------------ |
| `text` | `string` | none    | The text of the hint.          |
| `icon` | `Icon`   | none    | An icon shown before the text. |

Every other prop goes to the hint's `<span>`.

### Parts

These are exported for building a field by hand.

| Part               | What it is for                                                                                                                                                                              |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `FieldRoot`        | The root. It renders a `Stack` and takes its layout props.                                                                                                                                  |
| `FieldLabel`       | The label.                                                                                                                                                                                  |
| `FieldDescription` | The description. Muted unless you set `color` or `emphasis`.                                                                                                                                |
| `FieldError`       | The error message.                                                                                                                                                                          |
| `FieldAction`      | The container at the end of the label row.                                                                                                                                                  |
| `FieldHint`        | Static text for the action slot.                                                                                                                                                            |
| `FieldControl`     | A bare Base UI input for wiring your own control into a field. `render` swaps the element: `<FieldControl render={<textarea />} />`.                                                        |
| `FieldItem`        | Base UI's `Field.Item`, which scopes a label and description to one control in a group.                                                                                                     |
| `FieldValidity`    | Base UI's `Field.Validity`, which reads the field's validity state.                                                                                                                         |
| `FieldRow`         | The shared label row that [`Checkbox`](/forms/checkbox.md), [`Radio`](/forms/radio.md) and [`Switch`](/forms/switch.md) sit in. It swaps its error and description the same way Field does. |

## Layout

`FieldRoot` renders a `Stack`, so `RootProps` and a bare `FieldRoot` take its layout props (`gap`, `p`, `ax`, `ay`, `w` and so on) alongside Base UI's.

- It stretches its children across the field (`ax="stretch"`) unless you pass `ax`.
- It has no default `gap`. The field's `size` sets one, and a `gap` you pass replaces it.
- The label, description and error take the same `--forms-size-*-font-size` the control itself reads, so they can't drift from the text inside it.

## Accessibility

- **The control is described by whichever message is showing.** While the error shows, the description is unmounted, not just hidden, so its id leaves the control's `aria-describedby`.
- **An outside error marks the control invalid.** With `invalid` and `ErrorProps={{ match: true, children: message }}`, the control takes `aria-invalid` and the message shows.

## Gotchas

### Label, description and action

- A `label`, `description` or `action` that renders nothing (`false`, `null`, `""`) paints nothing.
- The action sits at the row's end and holds its width, so a long label wraps beside it and not under it.
- An action taller than the label row grows the row. It does not overlap the label or the control.
- In a grid of side-by-side fields, a wide action can drop to its own line and push its control below its neighbours'. Keep actions short there.
- `ActionProps.children` wins over `action`, the same way it does on [`Card`](/cards/card.md).

### Required and disabled

- `required` stamps `data-required` on the root. A `FieldControl` or `InputControl` inside falls back to the field's `required` unless it sets its own.
- A required field over several controls makes every `FieldControl` or `InputControl` inside it required. Pass `required={false}` on any that are optional.
- A field nested inside a required field starts unrequired.
- Other composed parts, such as `NumberFieldInput` or `SelectRoot`, don't read the field's `required`. Pass `required` to them directly. A custom control rendered through `FieldControl` with `render` does pick it up.

### Errors

- To show an error owned outside the field, such as a form library's or a server's, pass `invalid` and `ErrorProps={{ match: true, children: message }}`. `match: true` shows the message whatever the control's own validity says.
- With no message (`children` empty or `undefined`), `match: true` defers to the field's own validity, so the description stays.

### Slot props

- `RootProps`, `LabelProps`, `DescriptionProps`, `ErrorProps` and `ActionProps` are for when a top-level prop isn't expressive enough.
- `LabelProps` and `DescriptionProps` take no `children`, since their content is `label` and `description`. The same holds for `FieldRow`.
- When a top-level prop and `RootProps` set the same key, the top-level prop wins.
- A `render` of your own on the root replaces the `Stack`, so layout props passed beside it reach your element as plain attributes.
