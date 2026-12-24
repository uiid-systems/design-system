# Checkbox Group

> Several checkboxes under one label. The selection is collected into an array of values.

```tsx
import { CheckboxGroup } from "@uiid/design-system";

<CheckboxGroup
  label="Notification channels"
  items={[
    { value: "email", label: "Email" },
    { value: "sms", label: "SMS" },
  ]}
/>;
```

`CheckboxGroup` is also exported from `@uiid/forms`. Use it for a set of independent options. For a single option, use [`Checkbox`](/forms/checkbox.md).

## Examples

### Items

`items` is the short way to list the options. Each entry carries a `value`, a `label` and, optionally, `disabled`.

```tsx
export const Default = () => <CheckboxGroup items={ITEMS} />;
```

### Label and description

`label` and `description` name the whole group.

```tsx
export const WithLabel = () => (
  <CheckboxGroup label={LABEL} description={DESCRIPTION} items={ITEMS} />
);
```

### Horizontal

`orientation` is `vertical` (the default) or `horizontal`.

```tsx
export const Horizontal = () => (
  <CheckboxGroup orientation="horizontal" items={ITEMS} />
);
```

### Sizes

`size` scales every row at once. It is `xsmall`, `small`, `medium` or `large`, the same steps an Input or a Button uses.

```tsx
export const Sizes = () => (
  <Stack gap={6}>
    {SIZES.map((size) => (
      <CheckboxGroup
        key={size}
        size={size}
        orientation="horizontal"
        items={ITEMS}
      />
    ))}
  </Stack>
);
```

### Bordered and reversed

`bordered` and `reversed` apply to every row at once.

```tsx
export const Bordered = () => (
  <Stack gap={6}>
    <CheckboxGroup bordered items={ITEMS} />
    <CheckboxGroup bordered reversed orientation="horizontal" items={ITEMS} />
  </Stack>
);
```

### Full width

`w="full"` stretches the group across its container. A horizontal group shares the width evenly between its rows. A vertical group stretches each row across it, and a `bordered` frame follows the row out to the edge.

```tsx
export const Fullwidth = () => (
  <Stack gap={6} w="full">
    <CheckboxGroup w="full" orientation="horizontal" items={ITEMS} />
    <CheckboxGroup
      w="full"
      bordered
      orientation="horizontal"
      items={ITEMS}
      defaultValue={["email"]}
    />
    <CheckboxGroup w="full" bordered items={ITEMS} defaultValue={["email"]} />
  </Stack>
);
```

### Hidden indicators

`hideIndicators` hides the boxes from sight. They stay in the accessibility tree.

```tsx
export const HideIndicators = () => (
  <CheckboxGroup
    bordered
    hideIndicators
    orientation="horizontal"
    items={ITEMS}
  />
);
```

### Required

`required` marks the label only. HTML cannot express "at least one of these", so that rule lives in your validation.

```tsx
export const Required = () => (
  <CheckboxGroup required label={LABEL} items={ITEMS} />
);
```

### Disabled

`disabled` disables the whole group. It reaches every box.

```tsx
export const Disabled = () => (
  <CheckboxGroup disabled label={LABEL} items={ITEMS} />
);
```

### Invalid

Errors are published by name from the surrounding [`Form`](/forms/form.md). One `name` on the group does both jobs: it matches the group's field to the error, and it names every box's input so the group posts as a list of values.

```tsx
export const Invalid = () => (
  <Form errors={{ channels: ERROR }}>
    <CheckboxGroup name="channels" label={LABEL} items={ITEMS} />
  </Form>
);
```

### Controlled

Pass `value` and `onValueChange` to drive the group yourself.

```tsx
export const Controlled = () => {
  const [value, setValue] = useState<string[]>(["email"]);

  return (
    <Stack gap={3}>
      <CheckboxGroup
        label={LABEL}
        items={ITEMS}
        value={value}
        onValueChange={setValue}
      />
      <Text size={-1} emphasis="muted">
        Selected: {value.length ? value.join(", ") : "none"}
      </Text>
    </Stack>
  );
};
```

### Uncontrolled

Leave `value` unset and the group runs itself. `defaultValue` sets where it starts.

```tsx
export const Uncontrolled = () => (
  <CheckboxGroup label={LABEL} items={ITEMS} defaultValue={["email", "push"]} />
);
```

### Composed

Drop `items` and pass [`Checkbox`](/forms/checkbox.md) children instead. Each one can then carry its own description, size or slot content.

```tsx
export const Composed = () => (
  <CheckboxGroup label={LABEL} defaultValue={["email"]}>
    <Checkbox
      bordered
      value="email"
      label="Email"
      description="Digest, sent every Monday."
    />
    <Checkbox
      bordered
      value="sms"
      label="SMS"
      description="Only for urgent account activity."
    />
  </CheckboxGroup>
);
```

## Props

| Prop             | Type                                                     | Default      | Description                                                        |
| ---------------- | -------------------------------------------------------- | ------------ | ------------------------------------------------------------------ |
| `items`          | `{ value: string; label: string; disabled?: boolean }[]` | none         | The options. Leave it out to pass `Checkbox` children.             |
| `label`          | `ReactNode`                                              | none         | The label over the group.                                          |
| `description`    | `ReactNode`                                              | none         | Text under the group. An error replaces it while it shows.         |
| `action`         | `ReactNode`                                              | none         | Content at the end of the label row.                               |
| `name`           | `string`                                                 | none         | Names the field and every box's input.                             |
| `orientation`    | `"vertical" \| "horizontal"`                             | `"vertical"` | The direction the boxes are laid out in.                           |
| `w`              | `number \| "full" \| "screen"`                           | none         | A width in px, or the container's width.                           |
| `size`           | `"xsmall" \| "small" \| "medium" \| "large"`             | `"medium"`   | The size of every row.                                             |
| `bordered`       | `boolean`                                                | `false`      | Draws every row as a control surface.                              |
| `reversed`       | `boolean`                                                | `false`      | Puts every box after its label.                                    |
| `color`          | `PaletteColor`, such as `"red"` or `"blue"`              | none         | The palette hue of every checked box.                              |
| `hideIndicators` | `boolean`                                                | `false`      | Hides the boxes visually and keeps them in the accessibility tree. |
| `required`       | `boolean`                                                | `false`      | Marks the label. It does not validate anything.                    |
| `disabled`       | `boolean`                                                | `false`      | Disables every box.                                                |
| `CheckboxProps`  | `object`                                                 | none         | Props for every box rendered from `items`.                         |
| `IndicatorProps` | `object`                                                 | none         | Props for every box's indicator.                                   |
| `FieldProps`     | `object`                                                 | none         | Props for the [`Field`](/forms/field.md) around the group.         |

Every other prop, such as `value`, `defaultValue` and `onValueChange`, goes to the underlying [Base UI Checkbox Group](https://base-ui.com/react/components/checkbox-group), along with the layout props described below.

## Layout

The group lays its checkboxes out in a `Stack`, or a `Group` when `orientation="horizontal"`. It takes their layout props (`gap`, `p`, `m` and so on) alongside Base UI's. It does not take the alignment axes or `direction`, which `orientation` and `w` decide.

The checkboxes sit `gap={2}` apart by default. Pass `gap` to change it.

## Gotchas

- `required` only marks the label. Setting `required` on each box would demand that every box be checked. Validate the group's value instead, for example with `validate` in `FieldProps`.
- `CheckboxProps` is for anything the group doesn't surface itself. It only reaches boxes rendered from `items`, and it does not take the keys the group sets on each box: `name`, `hideIndicator`, `size`, `bordered`, `reversed`, `color`, `IndicatorProps`, `value`, `label` and `disabled`.
- `FieldProps` does not take `label`, `description`, `action`, `name`, `required`, `disabled`, `w` or `size`. Set those on the group.
- A `render` of your own replaces the `Stack` or `Group`, so layout props passed beside it reach your element as plain attributes.
