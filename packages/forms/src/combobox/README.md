# Combobox

> A text input that filters a list and commits to one of its options. The value has to come from the list.

Use Combobox when you want to:

- Narrow a long list by typing — `items` supplies the options and filtering is handled for you
- Label it inline with `label` and `description` instead of composing a `Field` by hand
- Put an icon or a hint inside the control with `before` and `after`
- Match a control row with `size` (`xsmall`, `small`, `medium`, `large`) — the tier reaches the input, so it lines up with a sibling [`Input`](../input/README.md)
- Tint it with a palette `color` (`red`, `blue`, …) — the hue paints the input and the popup together
- Soften the surface with `variant="ghost"`, or pass `w={null}` to let it size to its content rather than span its row, as it does by default
- Mark it `required`, `disabled`, or `readOnly`

Leave `value` unset and the combobox runs itself; pass `value` and `onValueChange` to drive it yourself. Give it a `name` and a surrounding [`Form`](../form/README.md) publishes the matching entry of its `errors` map onto it.

`value` is not limited to strings. `Combobox` is generic over `Value` and `Multiple`, as Base UI's `Root` is: pass `items` of records and `Value` is inferred from them, so `itemToStringLabel`, `value` and `onValueChange` are typed by the record, and `multiple` makes the value an array. Each row reads its text from `itemToStringLabel` when you pass it, then from an object value's own `label`, then its `value` field, then from a primitive value, never as `[object Object]`. Pass `itemToStringValue` for a `name`d field, so the hidden input holds a useful value; the monolith keys object rows by it too. An object with neither a `label` nor a primitive `value` field renders an empty row, so pass `itemToStringLabel` for one. `ComboboxItem` takes the same `label` when you compose the list yourself. The monolith renders flat `items` only; compose the parts for grouped items.

For multiple selection, compose the parts: `ComboboxChips` replaces the plain input row and `ComboboxValue` renders one chip per selected item. The full tree — `ComboboxRoot`, `ComboboxInput`, `ComboboxPortal`, `ComboboxPositioner`, `ComboboxPopup`, `ComboboxList`, `ComboboxItem`, `ComboboxEmpty`, and the chip parts — is exported, and slot overrides (`RootProps`, `InputProps`, `InputGroupProps`, `PortalProps`, `PositionerProps`, `PopupProps`, `ListProps`) reach them from the monolithic component. When a top-level prop and `RootProps` set the same key, the top-level prop wins. Combobox passes a top-level `aria-*` or `data-*` attribute to the input, and it wins over the same key in `InputProps`: the two values are not joined, so an `aria-describedby` set in both keeps only the top-level one. `ComboboxInput` renders the input group around its control row only, leaving the label, description and error outside it, so the popup opens against the control rather than below the description. Never wrap `ComboboxInput` in `ComboboxInputGroup`: that nests a second group, the outer one takes the popup's anchor, and the popup opens below the description again. To reach the group, pass `InputGroupProps` to `ComboboxInput`, or to the monolithic component, which merges it with any `InputGroupProps` inside `InputProps`, the top-level value winning a conflict.

When you compose the parts, `required` goes in two places: on `ComboboxRoot` to make the control required, and on `ComboboxInput` to show the label's required marker. Neither does the other's job, since `ComboboxRoot` alone leaves the label unmarked. `ComboboxInput`'s `required` also puts the native `required` attribute on the query text input, and in multiple-select mode that input is empty whenever nothing is being typed, so the form fails validation even when values are selected.

The popup renders a [`Card`](../../../cards/src/card/README.md) and `ComboboxChips` a `Group`. `PopupProps` takes the layout props `Card` spreads onto its container (`p`, `w`, `maxh`, ...) alongside Base UI's, though not its content slots like `title` or `footer`, and defaults to `p={2}`, `gap={0}`, and `w="full"`. The rows sit inside the Card's inner container, so `gap`, `ax`, and `ay` on the popup don't move them. The chips take the `Group`'s layout props and default to `gap={1}` and `ay="center"`; pass any of them to change it. A `render` of your own replaces the primitive, so layout props passed beside it reach your element as plain attributes.

`ComboboxList`, `ComboboxEmpty` and `ComboboxStatus` take a `size` (`small`, `medium`, `large`) that sets their text size and row padding. Give all three the `size` of the input, with `small` for an `xsmall` one too, and their text matches the input's and starts at the same inset. Left out, they keep their default look, where rows match `medium` and a status line has no padding. A size scales a row's label and any unsized `Text` inside it, but not a group label. A `render` of your own on the list or the status line replaces the element that carries the size. On the monolithic component, `ListProps={{ size: "small" }}` sizes the rows and the empty message; the top-level `size` is the input's alone.

Three CSS variables adjust the popup and the focus ring, all unset by default. The popup is portalled, so set the first two on `:root` or on a class passed to the popup, not on an element around the combobox.

- `--popup-layer-popup-max-width` caps the popup's width at a length such as `20rem`. The room on screen still limits it. By default the popup is at least as wide as its trigger, but the cap wins: with a trigger wider than the cap, the popup stops at the cap and is narrower than the trigger. Set it to `initial`, not `none`, to lift it.
- `--popup-layer-item-muted-color` colours a row's secondary text. In a row of your own, write `color: var(--popup-layer-item-muted-color)`. Unset, that text takes the row's own colour, which stays readable on a highlighted row at every hue. A colour you set has to clear 4.5:1 on the highlighted row as well as the resting one.
- `--forms-focus-color` colours the focus ring of form controls. Set it on one control, or on any element around several. `transparent` hides the ring, so give that control another visible focus style; the Clear and Trigger buttons inside it lose theirs too. An invalid control keeps its red ring.

Combobox and [`Autocomplete`](../autocomplete/README.md) share their popup, list, item, and empty layer. Reach for Autocomplete when the typed value stands on its own, and [`Select`](../select/README.md) when the list is short enough not to need filtering.

Additional props are forwarded to the underlying Base UI [Combobox](https://base-ui.com/react/components/combobox), except DOM attributes — `aria-*` and `data-*` land on the input, which is the focusable element and the one carrying `role="combobox"`. That is where a name or a `data-*` hook belongs, and Base UI's `Root` renders no element to carry one.
