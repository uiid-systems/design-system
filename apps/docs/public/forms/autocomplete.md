# Autocomplete

> A text input that suggests values as you type. The suggestions don't constrain it: the typed value stands on its own, whether or not it is in the list.

```tsx
import { Autocomplete } from "@uiid/design-system";

<Autocomplete
  label="Fruit"
  items={["Apple", "Banana", "Cherry"]}
  placeholder="Search fruit"
/>;
```

`Autocomplete` is also exported from `@uiid/forms`. When the value has to come from the list, use [`Combobox`](/forms/combobox.md).

## Examples

### Items

`items` supplies the suggestions. The list narrows as the user types, and anything they enter is accepted.

```tsx
export const Default = () => (
  <Autocomplete items={MOCK_AUTOCOMPLETE_ITEMS} placeholder="Search fruit" />
);
```

### Label and description

`label` and `description` label the input, so you don't compose a `Field` by hand.

```tsx
export const WithLabel = () => (
  <Autocomplete
    label="Fruit"
    description={DESCRIPTION}
    items={MOCK_AUTOCOMPLETE_ITEMS}
    placeholder="Search fruit"
  />
);
```

### Before and after

`before` and `after` put an icon or a hint inside the control.

```tsx
export const BeforeAfterSlots = () => (
  <Autocomplete
    label="Fruit"
    before={<SearchIcon />}
    items={MOCK_AUTOCOMPLETE_ITEMS}
    placeholder="Search fruit"
  />
);
```

### Sizes

`size` is `xsmall`, `small`, `medium` (the default) or `large`. The size reaches the input, so an autocomplete lines up with an [`Input`](/forms/input.md) of the same size.

```tsx
export const Sizes = () => (
  <Stack gap={4}>
    {SIZES.map((size) => (
      <Autocomplete
        key={size}
        size={size}
        label={size}
        items={MOCK_AUTOCOMPLETE_ITEMS}
        placeholder="Search fruit"
      />
    ))}
  </Stack>
);
```

### Colors

`color` takes a palette hue. The hue tints the input and the popup together.

```tsx
export const Colors = () => (
  <Stack gap={4}>
    {PALETTE_HUES.map((color) => (
      <Autocomplete
        key={color}
        color={color}
        label={color}
        items={MOCK_AUTOCOMPLETE_ITEMS}
        placeholder="Search fruit"
      />
    ))}
  </Stack>
);
```

### Required

`required` marks the label and the input.

```tsx
export const Required = () => (
  <Autocomplete label="Fruit" required items={MOCK_AUTOCOMPLETE_ITEMS} />
);
```

### Disabled and read-only

`disabled` and `readOnly` both stop the value from changing.

```tsx
export const Disabled = () => (
  <Stack gap={4}>
    <Autocomplete label="Disabled" disabled items={MOCK_AUTOCOMPLETE_ITEMS} />
    <Autocomplete
      label="Read only"
      readOnly
      defaultValue="cherry"
      items={MOCK_AUTOCOMPLETE_ITEMS}
    />
  </Stack>
);
```

### Invalid

Give the autocomplete a `name` and a surrounding [`Form`](/forms/form.md) publishes the matching entry of its `errors` map onto it.

```tsx
export const Invalid = () => (
  <Form errors={{ fruit: ERROR }}>
    <Autocomplete name="fruit" label="Fruit" items={MOCK_AUTOCOMPLETE_ITEMS} />
  </Form>
);
```

### Controlled

Pass `value` and `onValueChange` to drive the input yourself.

```tsx
export const Controlled = () => {
  const [value, setValue] = useState("apple");

  return (
    <Stack gap={3}>
      <Autocomplete
        label="Fruit"
        items={MOCK_AUTOCOMPLETE_ITEMS}
        value={value}
        onValueChange={setValue}
      />
      <Text size={-1} emphasis="muted">
        Value: {value || "—"}
      </Text>
    </Stack>
  );
};
```

### Uncontrolled

Leave `value` unset and the autocomplete runs itself. `defaultValue` sets where it starts.

```tsx
export const Uncontrolled = () => (
  <Autocomplete
    label="Fruit"
    items={MOCK_AUTOCOMPLETE_ITEMS}
    defaultValue="cherry"
  />
);
```

### One label over several controls

Wrap several autocompletes in a [`Field`](/forms/field.md) to share one label and description.

```tsx
export const Grouped = () => (
  <Field label="Fruit basket" description={DESCRIPTION}>
    <Group gap={2} evenly w="full">
      <Autocomplete items={MOCK_AUTOCOMPLETE_ITEMS} placeholder="First" />
      <Autocomplete items={MOCK_AUTOCOMPLETE_ITEMS} placeholder="Second" />
    </Group>
  </Field>
);
```

## Props

| Prop              | Type                                         | Default    | Description                                                               |
| ----------------- | -------------------------------------------- | ---------- | ------------------------------------------------------------------------- |
| `items`           | `readonly Value[]`                           | none       | The suggestions to filter and show. An `as const` list works.             |
| `label`           | `ReactNode`                                  | none       | The label above the input.                                                |
| `description`     | `ReactNode`                                  | none       | Text beneath the input. An error replaces it while it shows.              |
| `action`          | `ReactNode`                                  | none       | Content at the end of the label row.                                      |
| `placeholder`     | `string`                                     | none       | The input's placeholder.                                                  |
| `before`          | `ReactNode`                                  | none       | Content inside the control, before the text.                              |
| `after`           | `ReactNode`                                  | none       | Content inside the control, after the text.                               |
| `size`            | `"xsmall" \| "small" \| "medium" \| "large"` | `"medium"` | The control size.                                                         |
| `variant`         | `"ghost"`                                    | filled     | `ghost` softens the surface.                                              |
| `w`               | `number \| "full" \| "screen" \| null`       | `"full"`   | A width in px, or the row's width. `null` sizes the input to its content. |
| `color`           | `PaletteColor`, such as `"red"` or `"blue"`  | none       | The palette hue for the input and the popup.                              |
| `onFocus`         | `FocusEventHandler`                          | none       | Called when the input takes focus.                                        |
| `onBlur`          | `FocusEventHandler`                          | none       | Called when the input loses focus.                                        |
| `RootProps`       | `AutocompleteRootProps`                      | none       | Props for the root. A top-level prop wins over the same key here.         |
| `InputProps`      | `object`                                     | none       | Props for the input part.                                                 |
| `InputGroupProps` | `object`                                     | none       | Props for the group around the control row.                               |
| `PortalProps`     | `AutocompletePortalProps`                    | none       | Props for the portal.                                                     |
| `PositionerProps` | `AutocompletePositionerProps`                | none       | Props for the positioner.                                                 |
| `PopupProps`      | `object`                                     | none       | Props for the popup, including the layout props described under Styling.  |
| `ListProps`       | `object`                                     | none       | Props for the list.                                                       |

Every other prop, such as `name`, `value`, `onValueChange`, `required`, `disabled`, `readOnly` and `itemToStringValue`, goes to the underlying [Base UI Autocomplete](https://base-ui.com/react/components/autocomplete). DOM attributes are the exception: `aria-*` and `data-*` land on the input.

## Items that are not strings

`Autocomplete` is generic over its item `Value`, as Base UI's `Root` is, and infers it from `items`.

Base UI's Autocomplete has no `itemToStringLabel`. `itemToStringValue` is the text it fills the input with, so each row shows the same text. Without it, a row falls back to an object item's own `label`, then its `value` field, then to a primitive item. It never shows `[object Object]`.

An object with neither a `label` nor a primitive `value` field renders an empty row, so pass `itemToStringValue` for one.

## Composition

`Autocomplete` renders flat `items` only. For grouped items, or any other layout, compose the parts. `AutocompleteRoot`, `AutocompleteInputGroup`, `AutocompleteInput`, `AutocompletePortal`, `AutocompletePositioner`, `AutocompletePopup`, `AutocompleteList`, `AutocompleteItem` and `AutocompleteEmpty` are all exported.

- `AutocompleteItem` takes a `label` for the row's text when you compose the list yourself.
- `AutocompleteInput` renders the input group around its control row only. The label, description and error stay outside it, so the popup opens against the control, as in Combobox.
- For suggestions that load, `AutocompleteStatus` takes `loading` and `AutocompleteEmpty` takes `null` children, as their Combobox counterparts do. See [Combobox](/forms/combobox.md).
- Autocomplete and Combobox share their popup, list, item and empty layer.

## Styling

The popup renders a [`Card`](/cards/card.md). `PopupProps` takes the layout props `Card` spreads onto its container (`p`, `w`, `maxh` and so on) alongside Base UI's. It does not take Card's content slots, such as `title` or `footer`.

The popup defaults to `p={2}`, `gap={0}` and `w="full"`. Pass any of them to change it.

`--popup-layer-popup-max-width`, `--popup-layer-item-muted-color` and `--forms-focus-color` work here as they do on [`Combobox`](/forms/combobox.md).

## Accessibility

- **`aria-*` and `data-*` attributes land on the input.** It is the focusable element and the one carrying `role="combobox"`, so that is where a name or a `data-*` hook belongs. Base UI's `Root` renders no element to carry one.

## Gotchas

- Never wrap `AutocompleteInput` in `AutocompleteInputGroup`. That nests a second group, the outer one takes the popup's anchor, and the popup opens below the description. To reach the group, pass `InputGroupProps` to `AutocompleteInput` or to `Autocomplete`.
- `Autocomplete` merges its `InputGroupProps` with any `InputGroupProps` inside `InputProps`. The top-level value wins a conflict.
- A top-level `aria-*` or `data-*` attribute wins over the same key in `InputProps`. The two values are not joined, so an `aria-describedby` set in both keeps only the top-level one.
- When a top-level prop and `RootProps` set the same key, the top-level prop wins.
- The rows sit inside the Card's inner container, so `gap`, `ax` and `ay` on the popup don't move them.
- A `render` of your own on the popup replaces the `Card`, so layout props passed beside it reach your element as plain attributes.
