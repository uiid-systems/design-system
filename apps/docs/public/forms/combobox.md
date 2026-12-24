# Combobox

> A text input that filters a list and commits to one of its options. The value has to come from the list.

```tsx
import { Combobox } from "@uiid/design-system";

<Combobox
  label="Fruit"
  items={["Apple", "Banana", "Cherry"]}
  placeholder="Search fruit"
/>;
```

`Combobox` is also exported from `@uiid/forms`. When the typed value should stand on its own, use [`Autocomplete`](/forms/autocomplete.md). When the list is short enough not to need filtering, use [`Select`](/forms/select.md).

## Examples

### Items

`items` supplies the options. Typing narrows the list, and filtering is handled for you.

```tsx
export const Default = () => (
  <Combobox items={MOCK_COMBOBOX_ITEMS} placeholder="Search fruit" />
);
```

### Label and description

`label` and `description` label the input, so you don't compose a `Field` by hand.

```tsx
export const WithLabel = () => (
  <Combobox
    label="Fruit"
    description={DESCRIPTION}
    items={MOCK_COMBOBOX_ITEMS}
    placeholder="Search fruit"
  />
);
```

### Keywords

An option record can carry `keywords`, extra text that typing matches and no row shows. Here "holl" finds the Netherlands.

```tsx
export const Keywords = () => (
  <Combobox
    label="Country"
    description="Other names work too, such as Holland or Deutschland."
    placeholder="Search countries"
    items={[
      { value: "at", label: "Austria", keywords: ["Österreich"] },
      { value: "de", label: "Germany", keywords: ["Deutschland"] },
      { value: "nl", label: "Netherlands", keywords: ["Holland"] },
      { value: "ch", label: "Switzerland", keywords: ["Schweiz", "Suisse"] },
      { value: "fr", label: "France" },
    ]}
  />
);
```

### Before and after

`before` and `after` put an icon or a hint inside the control. Content passed as `after` sits before the Clear and Trigger buttons.

```tsx
export const BeforeAfterSlots = () => (
  <Combobox
    label="Fruit"
    before={<SearchIcon />}
    items={MOCK_COMBOBOX_ITEMS}
    placeholder="Search fruit"
  />
);
```

### Sizes

`size` is `xsmall`, `small`, `medium` (the default) or `large`. The size reaches the input, so a combobox lines up with an [`Input`](/forms/input.md) of the same size.

```tsx
export const Sizes = () => (
  <Stack gap={4}>
    {SIZES.map((size) => (
      <Combobox
        key={size}
        size={size}
        label={size}
        items={MOCK_COMBOBOX_ITEMS}
        placeholder="Search fruit"
      />
    ))}
  </Stack>
);

const POPUP_SIZES: NonNullable<ComboboxListProps["size"]>[] = [
  "small",
  "medium",
  "large",
];
```

### Popup sizes

`ComboboxList`, `ComboboxEmpty` and `ComboboxStatus` take a `size` of `small`, `medium` or `large` that sets their text size and row padding. Give all three the input's `size` and their text matches the input's and starts at the same inset.

```tsx
export const PopupSizes = () => (
  <Stack gap={4}>
    {POPUP_SIZES.map((size) => (
      <ComboboxRoot key={size} items={MOCK_COMBOBOX_ITEMS}>
        <ComboboxInput size={size} label={size} placeholder="Search fruit" />
        <ComboboxPortal>
          <ComboboxPositioner>
            <ComboboxPopup>
              <ComboboxStatus size={size}>Fruit in season</ComboboxStatus>
              <ComboboxList size={size}>
                {(item: string) => <ComboboxItem key={item} value={item} />}
              </ComboboxList>
              <ComboboxEmpty size={size} />
            </ComboboxPopup>
          </ComboboxPositioner>
        </ComboboxPortal>
      </ComboboxRoot>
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
      <Combobox
        key={color}
        color={color}
        label={color}
        items={MOCK_COMBOBOX_ITEMS}
        placeholder="Search fruit"
      />
    ))}
  </Stack>
);
```

### Required

`required` marks the label and makes the control required.

```tsx
export const Required = () => (
  <Combobox label="Fruit" required items={MOCK_COMBOBOX_ITEMS} />
);
```

### Disabled and read-only

`disabled` and `readOnly` both stop the value from changing.

```tsx
export const Disabled = () => (
  <Stack gap={4}>
    <Combobox label="Disabled" disabled items={MOCK_COMBOBOX_ITEMS} />
    <Combobox
      label="Read only"
      readOnly
      defaultValue="cherry"
      items={MOCK_COMBOBOX_ITEMS}
    />
  </Stack>
);
```

### Invalid

Give the combobox a `name` and a surrounding [`Form`](/forms/form.md) publishes the matching entry of its `errors` map onto it.

```tsx
export const Invalid = () => (
  <Form errors={{ fruit: ERROR }}>
    <Combobox name="fruit" label="Fruit" items={MOCK_COMBOBOX_ITEMS} />
  </Form>
);
```

### Controlled

Pass `value` and `onValueChange` to drive the combobox yourself.

```tsx
export const Controlled = () => {
  const [value, setValue] = useState("apple");

  return (
    <Stack gap={3}>
      <Combobox
        label="Fruit"
        items={MOCK_COMBOBOX_ITEMS}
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

### Uncontrolled

Leave `value` unset and the combobox runs itself. `defaultValue` sets where it starts.

```tsx
export const Uncontrolled = () => (
  <Combobox label="Fruit" items={MOCK_COMBOBOX_ITEMS} defaultValue="cherry" />
);
```

### Multiple selection

For multiple selection, compose the parts. `ComboboxChips` replaces the plain input row, and `ComboboxValue` renders one chip per selected item.

```tsx
export const Multiple = () => (
  <ComboboxRoot multiple items={MOCK_COMBOBOX_ITEMS}>
    <ComboboxChips>
      <ComboboxValue>
        {(selected: string[]) =>
          selected.map((item) => (
            <ComboboxChip key={item}>
              {item}
              <ComboboxChipRemove />
            </ComboboxChip>
          ))
        }
      </ComboboxValue>
      <ComboboxInput placeholder="Add fruit" />
    </ComboboxChips>

    <ComboboxPortal>
      <ComboboxPositioner>
        <ComboboxPopup>
          <ComboboxList>
            {(item: string) => <ComboboxItem key={item} value={item} />}
          </ComboboxList>
          <ComboboxEmpty />
        </ComboboxPopup>
      </ComboboxPositioner>
    </ComboboxPortal>
  </ComboboxRoot>
);
```

### Custom rows

Give a composed `ComboboxItem` `children` and they draw the whole row in place of its label. The row keeps its padding, highlight and option role. `ComboboxItemIndicator` marks the selected row, and `itemToStringLabel` still supplies the input's text and what typing filters by.

```tsx
export const CustomRows = () => (
  <ComboboxRoot
    items={MOCK_COMBOBOX_PEOPLE}
    itemToStringLabel={(person: MockComboboxPerson) => person.name}
    defaultValue={MOCK_COMBOBOX_PEOPLE[0]}
  >
    <ComboboxInput label="Person" placeholder="Search people" />

    <ComboboxPortal>
      <ComboboxPositioner>
        <ComboboxPopup>
          <ComboboxList>
            {(person: MockComboboxPerson) => (
              <ComboboxItem key={person.id} value={person}>
                <Group gap={3} ay="center">
                  <UserIcon aria-hidden />
                  <Stack>
                    <Text>{person.name}</Text>
                    <Text size={-1} emphasis="muted">
                      {person.role}
                    </Text>
                  </Stack>
                </Group>
                <ComboboxItemIndicator />
              </ComboboxItem>
            )}
          </ComboboxList>
          <ComboboxEmpty />
        </ComboboxPopup>
      </ComboboxPositioner>
    </ComboboxPortal>
  </ComboboxRoot>
);
```

### Items that load

Put `ComboboxStatus` in the popup and pass it `loading`. A spinner leads its children while `loading` is true. Pass `null` to `ComboboxEmpty` while the list loads, so the popup does not also say "No results found."

```tsx
export const LazyItems = () => {
  const [opened, setOpened] = useState(false);
  const [items, setItems] = useState<string[]>();
  const loading = items === undefined;

  useEffect(() => {
    if (!opened) return;
    // Stands in for a request.
    const timeout = setTimeout(() => setItems(MOCK_COMBOBOX_COUNTRIES), 1500);
    return () => clearTimeout(timeout);
  }, [opened]);

  return (
    <ComboboxRoot
      items={items ?? []}
      onOpenChange={(open) => {
        if (open) setOpened(true);
      }}
    >
      <ComboboxInput label="Country" placeholder="Search countries" />

      <ComboboxPortal>
        <ComboboxPositioner>
          <ComboboxPopup>
            <ComboboxStatus loading={loading}>
              {loading ? "Loading…" : null}
            </ComboboxStatus>
            <ComboboxList>
              {(item: string) => <ComboboxItem key={item} value={item} />}
            </ComboboxList>
            <ComboboxEmpty>{loading ? null : undefined}</ComboboxEmpty>
          </ComboboxPopup>
        </ComboboxPositioner>
      </ComboboxPortal>
    </ComboboxRoot>
  );
};
```

### One label over several controls

Wrap several comboboxes in a [`Field`](/forms/field.md) to share one label and description.

```tsx
export const Grouped = () => (
  <Field label="Fruit basket" description={DESCRIPTION}>
    <Group gap={2} evenly w="full">
      <Combobox items={MOCK_COMBOBOX_ITEMS} placeholder="First" />
      <Combobox items={MOCK_COMBOBOX_ITEMS} placeholder="Second" />
    </Group>
  </Field>
);
```

## Props

| Prop              | Type                                         | Default    | Description                                                               |
| ----------------- | -------------------------------------------- | ---------- | ------------------------------------------------------------------------- |
| `items`           | `readonly Value[]`                           | none       | The options to filter and show. An `as const` list works.                 |
| `label`           | `ReactNode`                                  | none       | The label above the input.                                                |
| `description`     | `ReactNode`                                  | none       | Text beneath the input. An error replaces it while it shows.              |
| `action`          | `ReactNode`                                  | none       | Content at the end of the label row.                                      |
| `placeholder`     | `string`                                     | none       | The input's placeholder.                                                  |
| `before`          | `ReactNode`                                  | none       | Content inside the control, before the text.                              |
| `after`           | `ReactNode`                                  | none       | Content inside the control, before the Clear and Trigger buttons.         |
| `size`            | `"xsmall" \| "small" \| "medium" \| "large"` | `"medium"` | The size of the input. It does not size the popup's rows.                 |
| `variant`         | `"ghost"`                                    | filled     | `ghost` softens the surface.                                              |
| `w`               | `number \| "full" \| "screen" \| null`       | `"full"`   | A width in px, or the row's width. `null` sizes the input to its content. |
| `color`           | `PaletteColor`, such as `"red"` or `"blue"`  | none       | The palette hue for the input and the popup.                              |
| `onFocus`         | `FocusEventHandler`                          | none       | Called when the input takes focus.                                        |
| `onBlur`          | `FocusEventHandler`                          | none       | Called when the input loses focus.                                        |
| `RootProps`       | `ComboboxRootProps`                          | none       | Props for the root. A top-level prop wins over the same key here.         |
| `InputProps`      | `object`                                     | none       | Props for the input part.                                                 |
| `InputGroupProps` | `object`                                     | none       | Props for the group around the control row.                               |
| `PortalProps`     | `ComboboxPortalProps`                        | none       | Props for the portal.                                                     |
| `PositionerProps` | `ComboboxPositionerProps`                    | none       | Props for the positioner.                                                 |
| `PopupProps`      | `object`                                     | none       | Props for the popup, including the layout props described under Styling.  |
| `ListProps`       | `object`                                     | none       | Props for the list. Its `size` sizes the rows and the empty message.      |

Every other prop, such as `name`, `value`, `onValueChange`, `multiple`, `required`, `disabled`, `readOnly`, `filter`, `itemToStringLabel` and `itemToStringValue`, goes to the underlying [Base UI Combobox](https://base-ui.com/react/components/combobox). DOM attributes are the exception: `aria-*` and `data-*` land on the input.

### ComboboxList, ComboboxEmpty and ComboboxStatus

| Prop      | Type                             | Default | Description                                               |
| --------- | -------------------------------- | ------- | --------------------------------------------------------- |
| `size`    | `"small" \| "medium" \| "large"` | none    | Text size and padding. All three parts take it.           |
| `loading` | `boolean`                        | `false` | `ComboboxStatus` only. Leads the children with a spinner. |

### ComboboxItem

| Prop       | Type        | Default | Description                                            |
| ---------- | ----------- | ------- | ------------------------------------------------------ |
| `value`    | `Value`     | none    | The value this item selects.                           |
| `label`    | `ReactNode` | none    | The row's text, for a value that is not its own label. |
| `children` | `ReactNode` | none    | Draws the whole row in place of the label.             |

### ComboboxItemIndicator

| Prop          | Type        | Default | Description                                                            |
| ------------- | ----------- | ------- | ---------------------------------------------------------------------- |
| `keepMounted` | `boolean`   | `true`  | Keeps the indicator in the DOM, hidden, on rows that are not selected. |
| `children`    | `ReactNode` | a check | Your own mark for the selected row.                                    |

## Values that are not strings

`Combobox` is generic over `Value` and `Multiple`, as Base UI's `Root` is. Pass `items` of records and `Value` is inferred from them, so `itemToStringLabel`, `value` and `onValueChange` are typed by the record. `multiple` makes the value an array.

Each row reads its text from `itemToStringLabel` when you pass it, then from an object value's own `label`, then its `value` field, then from a primitive value. It never shows `[object Object]`.

- Pass `itemToStringValue` for a field with a `name`, so the hidden input holds a useful value. `Combobox` keys object rows by it too.
- An object with neither a `label` nor a primitive `value` field renders an empty row, so pass `itemToStringLabel` for one.
- `ComboboxItem` takes the same `label` when you compose the list yourself.

## Search keywords

An option record can carry `keywords: string[]`. `{ value: "nl", label: "Netherlands", keywords: ["Holland"] }` is found by "holl".

- The field lives on the item itself, next to whatever other fields the record has, so `value` and `onValueChange` carry it too.
- It works the same on `Combobox`, on `ComboboxRoot`, with `multiple`, and on each option inside a group.
- Keywords match as labels do, with Base UI's `contains` filter in the root's `locale`.
- A `filter` of your own replaces the whole match, so keywords are ignored unless it reads them. `filter={null}` turns filtering off.
- A primitive item such as a string has nowhere to hold keywords. Make it a record to give it some.

## Composition

`Combobox` renders flat `items` only. For grouped items, multiple selection or custom rows, compose the parts. `ComboboxRoot`, `ComboboxInput`, `ComboboxPortal`, `ComboboxPositioner`, `ComboboxPopup`, `ComboboxList`, `ComboboxItem`, `ComboboxItemIndicator`, `ComboboxEmpty`, `ComboboxStatus` and the chip parts (`ComboboxChips`, `ComboboxChip`, `ComboboxChipRemove`, `ComboboxValue`) are all exported.

- `ComboboxInput` renders the input group around its control row only. The label, description and error stay outside it, so the popup opens against the control and not below the description.
- `ComboboxItemIndicator` shows a check by default, or `children` of your own. It stays mounted on every row and hidden until the row is selected, so picking one never shifts the layout. Pass `keepMounted={false}` to mount it on the selected row only. The default rows show no indicator.
- `ComboboxEmpty` says "No results found." when you leave its children out.
- Combobox and [`Autocomplete`](/forms/autocomplete.md) share their popup, list, item and empty layer.

For a list that loads when its popup opens:

```tsx
<ComboboxStatus loading={loading}>{loading ? "Loading…" : null}</ComboboxStatus>
<ComboboxList>{(item: string) => <ComboboxItem key={item} value={item} />}</ComboboxList>
<ComboboxEmpty>{loading ? null : undefined}</ComboboxEmpty>
```

## Styling

### Popup and chips

The popup renders a [`Card`](/cards/card.md) and `ComboboxChips` a `Group`.

- `PopupProps` takes the layout props `Card` spreads onto its container (`p`, `w`, `maxh` and so on) alongside Base UI's. It does not take Card's content slots, such as `title` or `footer`. The popup defaults to `p={2}`, `gap={0}` and `w="full"`.
- The chips take the `Group`'s layout props and default to `gap={1}` and `ay="center"`. Pass any of them to change it.

### Row sizes

- With no `size`, `ComboboxList`, `ComboboxEmpty` and `ComboboxStatus` keep their default look, where rows match `medium` and a status line has no padding.
- For an `xsmall` input, `small` matches the text size but sits a little further in.
- A size scales a row's label and any `Text` inside it that is unsized or `size={0}`. It does not scale a group label.
- On `Combobox`, `ListProps={{ size: "small" }}` sizes the rows and the empty message. The top-level `size` is the input's alone.

### CSS variables

Three CSS variables adjust the popup and the focus ring. All are unset by default. The popup is portalled, so set the first two on `:root` or on a class passed to the popup, not on an element around the combobox.

- `--popup-layer-popup-max-width` caps the popup's width at a length such as `20rem`. The room on screen still limits it. By default the popup is at least as wide as its trigger, but the cap wins: with a trigger wider than the cap, the popup stops at the cap and is narrower than the trigger. Set it to `initial`, not `none`, to lift it.
- `--popup-layer-item-muted-color` colors a row's secondary text. In a row of your own, write `color: var(--popup-layer-item-muted-color)`. Unset, that text takes the row's own color, which stays readable on a highlighted row at every hue. For a quieter one, `var(--shade-muted)` clears 4.5:1 on a highlighted row at every hue. `--palette-on-tint-muted` does not.
- `--forms-focus-color` colors the focus ring of form controls. The ring is often drawn around the control, where a variable set through the control's own `className` cannot reach it. Set it with `InputGroupProps={{ className }}` here, with `FieldProps={{ className }}` on other controls, or on any element around them.

## Accessibility

- **`aria-*` and `data-*` attributes land on the input.** It is the focusable element and the one carrying `role="combobox"`, so that is where a name or a `data-*` hook belongs. Base UI's `Root` renders no element to carry one.
- **A custom row's name is the text its children show.** Hide decorative content from assistive technology with `aria-hidden`.
- **Give a loading status some text.** The spinner in `ComboboxStatus` is hidden from screen readers, which read the children, so pass text such as "Loading…". With no children it shows nothing, even while `loading`.
- **Keep `ComboboxStatus` mounted and change its children.** A screen reader can miss a message that arrives together with its live region.
- **A focus ring needs 3:1 against what is behind it.** Setting `--forms-focus-color` to `transparent` hides the ring, so give that control another visible focus style. The Clear and Trigger buttons lose theirs too.

## Gotchas

### Slot props

- When a top-level prop and `RootProps` set the same key, the top-level prop wins.
- A top-level `aria-*` or `data-*` attribute wins over the same key in `InputProps`. The two values are not joined, so an `aria-describedby` set in both keeps only the top-level one.
- `InputProps` takes no `after`, which carries the Clear and Trigger buttons. Pass trailing content as the top-level `after`.
- `Combobox` merges its `InputGroupProps` with any `InputGroupProps` inside `InputProps`. The top-level value wins a conflict.

### Composing the parts

- Never wrap `ComboboxInput` in `ComboboxInputGroup`. That nests a second group, the outer one takes the popup's anchor, and the popup opens below the description. To reach the group, pass `InputGroupProps` to `ComboboxInput` or to `Combobox`.
- `required` goes in two places: on `ComboboxRoot` to make the control required, and on `ComboboxInput` to show the label's required marker. Neither does the other's job, and `ComboboxRoot` alone leaves the label unmarked.
- `ComboboxInput`'s `required` also puts the native `required` attribute on the query text input. In multiple-select mode that input is empty whenever nothing is being typed, so the form fails validation even when values are selected.

### Layout

- The rows sit inside the Card's inner container, so `gap`, `ax` and `ay` on the popup don't move them.
- A `render` of your own on the popup or the chips replaces the `Card` or `Group`, so layout props passed beside it reach your element as plain attributes.
- A `render` of your own on the list or the status line replaces the element that carries the `size`.
