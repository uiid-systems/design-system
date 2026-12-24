# Select

> A dropdown for picking one or more values from a known list. Pass `items` for the common case, or compose the rows yourself when the list needs its own markup.

```tsx
import { Select } from "@uiid/design-system";

<Select
  label="Typeface"
  items={[
    { value: "sans", label: "Sans-serif" },
    { value: "serif", label: "Serif" },
  ]}
/>;
```

`Select` is also exported from `@uiid/forms`. When the list is long enough to need filtering, use [`Combobox`](/forms/combobox.md). When the typed value doesn't have to come from the list, use [`Autocomplete`](/forms/autocomplete.md). For two to four options worth showing at once, use [`ToggleGroup`](/forms/toggle-group.md) or [`RadioGroup`](/forms/radio-group.md).

## Examples

### Items

`items` is the list of options. Each entry has a `value` and a `label`. With no `placeholder`, a single select starts on its first enabled item.

```tsx
export const Default = () => <Select items={MOCK_SELECT_ITEMS} />;
```

### With a label

`label` and `description` put a label above the trigger and help text below it, so you don't compose a `Field` yourself.

```tsx
export const WithLabel = () => (
  <Select
    label="Typeface"
    description={DESCRIPTION}
    items={MOCK_SELECT_ITEMS}
  />
);
```

### Placeholder

With a `placeholder` the select opens empty instead of preselecting the first enabled item.

```tsx
export const Placeholder = () => (
  <Select placeholder="Select a typeface" items={MOCK_SELECT_ITEMS} />
);
```

### Sizes

`size` is `xsmall`, `small`, `medium` (the default) or `large`. These are the same steps Input and Button use.

```tsx
export const Sizes = () => (
  <Stack gap={4}>
    {SIZES.map((size) => (
      <Select key={size} size={size} label={size} items={MOCK_SELECT_ITEMS} />
    ))}
  </Stack>
);
```

### Colors

`color` takes a palette hue. It tints the trigger and the popup together.

```tsx
export const Colors = () => (
  <Stack gap={4}>
    {PALETTE_HUES.map((color) => (
      <Select
        key={color}
        color={color}
        label={color}
        items={MOCK_SELECT_ITEMS}
      />
    ))}
  </Stack>
);
```

### Ghost

`variant="ghost"` drops the trigger's resting surface.

```tsx
export const Ghost = () => <Select variant="ghost" items={MOCK_SELECT_ITEMS} />;
```

### Before and after

`before` and `after` put an icon or a hint inside the trigger, on either side of the value.

```tsx
export const BeforeAfterSlots = () => (
  <Stack gap={4}>
    <Select before={<SearchIcon />} items={MOCK_SELECT_ITEMS} />
    <Select after={<AtSignIcon />} items={MOCK_SELECT_ITEMS} />
    <Select
      before={<SearchIcon />}
      after={<Text size={-1}>optional</Text>}
      items={MOCK_SELECT_ITEMS}
    />
  </Stack>
);
```

### Icons and descriptions

An item can carry an `icon` and a `description`. The trigger still shows only the `label`.

```tsx
export const ItemContent = () => (
  <Stack gap={4}>
    <Select label="With icons" items={MOCK_SELECT_ITEMS} />
    <Select label="With descriptions" items={DESCRIBED_ITEMS} />
  </Stack>
);
```

### Custom rows

Give an item `children` and they draw the row in place of its `icon`, `label` and `description`. Use this for a badge beside the name, a swatch or a two-column row. The row lays out as a `Group`, so a fragment of two nodes splits across it. `label` is still required: it is what the trigger shows and what typeahead matches.

```tsx
export const ItemNodes = () => (
  <Select label="Typeface" items={SPECIMEN_ITEMS} />
);
```

### Multiple

`multiple` collects several values. The trigger lists the selection and the popup keeps each row's checked state. A multiple select starts empty.

```tsx
export const Multiple = () => (
  <Select
    multiple
    label="Typefaces"
    placeholder="Select typefaces"
    items={MOCK_SELECT_ITEMS}
    defaultValue={["sans", "mono"]}
  />
);
```

### Full width

`w="full"` stretches the select to its container. A number sets a width in px.

```tsx
export const Fullwidth = () => (
  <Stack gap={4} w="full">
    <Select w="full" items={MOCK_SELECT_ITEMS} />
    <Select items={MOCK_SELECT_ITEMS} />
  </Stack>
);
```

### Long values

The trigger never grows past its container. A long value truncates instead.

```tsx
export const TruncatedValue = () => (
  <Stack gap={4} maxw={280}>
    <Select w="full" items={LONG_ITEMS} defaultValue="long" />
    <Select
      w="full"
      before={<SearchIcon />}
      items={LONG_ITEMS}
      defaultValue="long"
    />
  </Stack>
);
```

### Required

`required` marks the label and requires a value before the form submits.

```tsx
export const Required = () => (
  <Select required label="Typeface" items={MOCK_SELECT_ITEMS} />
);
```

### Disabled and read-only

`disabled` blocks the trigger and dims the label and description. `readOnly` shows the value without letting it change.

```tsx
export const Disabled = () => (
  <Stack gap={4}>
    <Select disabled label="Disabled" items={MOCK_SELECT_ITEMS} />
    <Select readOnly label="Read only" items={MOCK_SELECT_ITEMS} />
  </Stack>
);
```

### Invalid

Give the select a `name` and a surrounding [`Form`](/forms/form.md) puts the matching entry of its `errors` map on it.

```tsx
export const Invalid = () => (
  <Form errors={{ typeface: ERROR }}>
    <Select
      name="typeface"
      label="Typeface"
      placeholder="Select a typeface"
      items={MOCK_SELECT_ITEMS}
    />
  </Form>
);
```

### Controlled

Leave `value` unset and the select keeps its own state, starting from `defaultValue`. Pass `value` and `onValueChange` to drive it yourself.

```tsx
export const Controlled = () => {
  const [value, setValue] = useState("sans");

  return (
    <Stack gap={3}>
      <Select
        label="Typeface"
        items={MOCK_SELECT_ITEMS}
        value={value}
        onValueChange={(next) => setValue(next ?? "")}
      />
      <Text size={-1} emphasis="muted">
        Value: {value || "—"}
      </Text>
    </Stack>
  );
};
```

### Composed rows

Leave out `items` and pass `SelectItem` children to build the list yourself. The trigger still reads each item's `label`. A composed list never preselects its first option, so give it a `placeholder`.

```tsx
export const Composed = () => (
  <Select placeholder="Select a typeface">
    <SelectItem value="sans" label="Sans-serif" />
    <SelectItem value="serif" label="Serif" />
    <SelectItem value="mono" label="Monospace" />
  </Select>
);
```

### Groups

Wrap composed rows in a `SelectGroup` with a `SelectGroupLabel` to label a run of them, and put a `SelectSeparator` between groups.

```tsx
export const ComposedGroups = () => (
  <Select label="Typeface" placeholder="Select a typeface">
    <SelectGroup>
      <SelectGroupLabel>Sans-serif</SelectGroupLabel>
      <SelectItem value="inter" label="Inter" />
      <SelectItem value="geist" label="Geist" />
    </SelectGroup>
    <SelectSeparator />
    <SelectGroup>
      <SelectGroupLabel>Serif</SelectGroupLabel>
      <SelectItem value="lora" label="Lora" />
      <SelectItem value="merriweather" label="Merriweather" />
    </SelectGroup>
  </Select>
);
```

### Trigger text

`itemToStringLabel` formats the trigger's text from the selected value, so the closed select can read differently from the open list. Here the rows spell each currency out and the trigger shows its code. The rows keep their own `label`.

```tsx
export const TriggerText = () => (
  <Select
    label="Currency"
    items={CURRENCY_ITEMS}
    defaultValue="eur"
    itemToStringLabel={(value) => value.toUpperCase()}
  />
);
```

### One label over several selects

Wrap several selects in a [`Field`](/forms/field.md) to share one label and description. Each select keeps its own `name`.

```tsx
export const Grouped = () => (
  <Field label="Type pairing" description={DESCRIPTION}>
    <Group gap={2} evenly w="full">
      <Select name="heading" w="full" items={MOCK_SELECT_ITEMS} />
      <Select name="body" w="full" items={MOCK_SELECT_ITEMS} />
    </Group>
  </Field>
);
```

### Backdrop

An open select dims the page behind it, so the menu can't get lost in the content around it. Pass `backdrop={false}` for a select that should sit quietly in a dense form.

```tsx
export const Backdrop = () => (
  <Stack gap={4}>
    <Select label="Dims the page" items={MOCK_SELECT_ITEMS} />
    <Select label="Sits quietly" backdrop={false} items={MOCK_SELECT_ITEMS} />
  </Stack>
);
```

## Props

| Prop          | Type                                         | Default    | Description                                                                               |
| ------------- | -------------------------------------------- | ---------- | ----------------------------------------------------------------------------------------- |
| `items`       | `readonly SelectItemProps<Value>[]`          | none       | The rows to render. Leave it out and pass `SelectItem` children to compose them yourself. |
| `placeholder` | `string`                                     | none       | Shown in the trigger while nothing is selected. Stops the first item being preselected.   |
| `label`       | `ReactNode`                                  | none       | The label above the trigger.                                                              |
| `description` | `ReactNode`                                  | none       | Help text below the trigger.                                                              |
| `action`      | `ReactNode`                                  | none       | Content for the field's action slot, passed to [`Field`](/forms/field.md).                |
| `size`        | `"xsmall" \| "small" \| "medium" \| "large"` | `"medium"` | The control size.                                                                         |
| `variant`     | `"ghost"`                                    | filled     | `ghost` drops the trigger's resting surface.                                              |
| `color`       | `PaletteColor`, such as `"red"` or `"blue"`  | none       | The palette hue for the trigger and the popup.                                            |
| `w`           | `number \| "full" \| "screen" \| null`       | none       | A width in px, or the container's width.                                                  |
| `before`      | `ReactNode`                                  | none       | Content inside the trigger, before the value.                                             |
| `after`       | `ReactNode`                                  | none       | Content inside the trigger, after the value.                                              |
| `backdrop`    | `boolean`                                    | `true`     | Dims the page behind the open popup. Visual only.                                         |

Every other prop, including `value`, `defaultValue`, `onValueChange`, `multiple`, `name`, `required`, `disabled`, `readOnly`, `itemToStringLabel`, `itemToStringValue` and `isItemEqualToValue`, goes to the underlying [Base UI Select](https://base-ui.com/react/components/select) root. The exception is DOM attributes: `aria-*` and `data-*` go on the trigger.

### Item props

Each entry in `items`, and each `SelectItem`, takes these props.

| Prop          | Type        | Default  | Description                                                             |
| ------------- | ----------- | -------- | ----------------------------------------------------------------------- |
| `value`       | `Value`     | required | A unique value that identifies the item.                                |
| `label`       | `string`    | required | The row's text. Also what the trigger shows and what typeahead matches. |
| `description` | `ReactNode` | none     | A second line under the label.                                          |
| `icon`        | `Icon`      | none     | An icon before the label.                                               |
| `disabled`    | `boolean`   | `false`  | Blocks the row. A disabled row is never preselected.                    |
| `children`    | `ReactNode` | none     | Draws the row in place of the `icon`, `label` and `description`.        |

An item also takes Base UI's Item props: `className`, `ref`, event handlers and `data-*`. `className` is a string and merges with the row's own class. An entry in `items` takes no `key`, since Select keys the rows itself.

### Slot props

Slot props reach the individual parts when a top-level prop isn't enough.

| Prop              | Reaches                                                                                                                            |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `RootProps`       | The Base UI root. A top-level prop wins over the same key here.                                                                    |
| `TriggerProps`    | The trigger. Takes no `size`, `w`, `variant`, `color`, `before`, `after` or `children`.                                            |
| `ValueProps`      | The value text in the trigger. Takes no `size` or `placeholder`.                                                                   |
| `IconProps`       | The chevron in the trigger.                                                                                                        |
| `PortalProps`     | The portal the popup renders in.                                                                                                   |
| `BackdropProps`   | The backdrop.                                                                                                                      |
| `PositionerProps` | The positioner, which places the popup against the trigger.                                                                        |
| `PopupProps`      | The popup. Takes no `color` or `children`.                                                                                         |
| `ListProps`       | The list of rows. Takes no `children`.                                                                                             |
| `FieldProps`      | The Field around the select. Takes no `name`, `required`, `disabled`, `size`, `w`, `label`, `description`, `action` or `children`. |

## Composition

Leave out `items` and pass children to build the list from parts.

```tsx
<Select label="Typeface" placeholder="Select a typeface">
  <SelectGroup>
    <SelectGroupLabel>Sans-serif</SelectGroupLabel>
    <SelectItem value="inter" label="Inter" />
    <SelectItem value="geist" label="Geist" />
  </SelectGroup>
  <SelectSeparator />
  <SelectItem value="lora" label="Lora" />
</Select>
```

- Select reads each `SelectItem`'s `label` off the children, so the trigger shows "Inter" and not the raw value. Labels still resolve from items inside a group or a fragment.
- A composed list never preselects its first option. Give it a `placeholder` or a `defaultValue`.
- Style a row's state through its `data-*` attributes, not through `className`.

The parts Select itself is built from are exported too: `SelectRoot`, `SelectTrigger`, `SelectValue`, `SelectIcon`, `SelectPortal`, `SelectBackdrop`, `SelectPositioner`, `SelectPopup` and `SelectList`.

## Object values

`value` is not limited to strings. `Select<number>`, or any object type, types `items` and `SelectItem` by the same `Value`, so a numeric or object value reaches `onValueChange` unchanged.

An object value needs up to three functions, all Base UI's own:

- **`isItemEqualToValue`** when the selection is not the same reference as the item.
- **`itemToStringLabel`** unless the object carries its own `label`. Base UI reads an object value's trigger text from the value itself, not from its `items` entry.
- **`itemToStringValue`** when the select has a `name`, so the hidden input holds a useful value and not serialized JSON. Select keys the rows by it too.

`itemToStringLabel` also works with string values, as in the trigger text example. It formats each value in turn under `multiple`, and it takes precedence over the item labels.

## Popup and positioning

By default the popup opens over the trigger and scrolls the selected row into view. A long list has arrows at its top and bottom edges that scroll it while hovered. Base UI hides the list's scrollbar while the arrows are mounted, and shows the scrollbar in place of the arrows when the select is opened by touch.

Pass `PositionerProps={{ alignItemWithTrigger: false }}` to anchor the popup below the trigger instead. Select then mounts no scroll arrows, so the list scrolls with a normal scrollbar for a mouse as well.

The popup renders a [`Card`](/cards/card.md), so `PopupProps` takes the layout props `Card` spreads onto its container (`p`, `w`, `maxh` and the rest) alongside Base UI's. It does not take Card's content slots, such as `title` or `footer`. The popup defaults to `p={2}`, `gap={0}` and `w="full"`. Pass any of them to change it.

## Styling

- `--popup-layer-popup-max-width` caps the popup's width.
- `--popup-layer-item-muted-color` colors a row's secondary text. It reaches an item's `description` too, when it is set on `:root` or on the popup.
- `--forms-focus-color` colors the focus ring.
- `--select-backdrop-opacity` and `--select-backdrop-z-index` set the backdrop's dim and its layer.

The first three work here as they do on [`Combobox`](/forms/combobox.md), which describes them in full. The backdrop's dim is lighter than a dialog's: a dialog owns the screen, where a select is still one field in a form the reader needs to keep their place in.

## Accessibility

- **A name or a `data-*` hook belongs on the trigger.** The trigger is the focusable element and the one with `role="combobox"`, and Base UI's root renders no element. That is why Select passes a top-level `aria-*` or `data-*` attribute to the trigger.
- **The list is named too.** A `label` names both the trigger and the listbox. With no `label`, the listbox takes the trigger's `aria-label` or `aria-labelledby`. A name passed in `ListProps` replaces either.
- **A select with no `label` needs a name of its own.** Pass `aria-label` or `aria-labelledby` on Select and it lands on the trigger.
- **An open select is modal.** Base UI's root is `modal` by default, so page scroll is locked and pointers outside the popup are blocked.

## Gotchas

### Selection

- A single select with `items` and no `placeholder` preselects its first enabled item. A disabled row is never preselected, so use `placeholder` for an empty start, not a disabled first row.
- A `multiple` select starts empty.
- `label` on an item is a string, not a node, because the trigger shows it and typeahead matches it. Use `children` for a row that needs markup, and `description` for a second line.

### Precedence

- A top-level prop wins over the same key in `RootProps`.
- A top-level `aria-*` or `data-*` attribute wins over the same key in `TriggerProps`. The two values are not joined, so an `aria-describedby` set in both keeps only the top-level one.
- `RootProps.items` reaches Base UI's root untouched. It takes Base UI's own shapes, which the top-level `items` does not render.

### Popup

- `backdrop={false}` changes how the select looks, never how it behaves. Scroll lock and outside-pointer blocking come from Base UI's `modal`, whether or not the dim is drawn.
- The rows sit inside the Card's inner container, so `gap`, `ax` and `ay` on `PopupProps` don't move them.
- A `render` of your own in `PopupProps` replaces the `Card`. Layout props passed beside it then reach your element as plain attributes.
- The scroll arrows follow the `alignItemWithTrigger` prop, not the position Base UI ends up using. When Base UI falls back to anchoring an aligned popup below the trigger on its own (a trigger near the top or bottom of the viewport, too little room, or a pinch-zoomed Safari), the arrows stay and the scrollbar stays hidden.

### Packages

- The backdrop uses Select's own `--select-backdrop-*` tokens, so `@uiid/forms` does not depend on `@uiid/overlays`. Theme a select's dim with those tokens, not the dialog's.
