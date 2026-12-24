# Select

> A dropdown over a known list of options. Pass `items` for the common case; compose the parts when the list needs its own markup.

Use Select when you want to:

- Pick from a fixed list — each entry in `items` carries `value` and `label`, and optionally an `icon`, a `description`, or `disabled`
- Draw a row yourself with an item's `children` — a badge beside the name, a swatch, a two-column layout — when two strings aren't enough
- Open empty rather than preselecting the first enabled option by giving it a `placeholder` — a disabled row is never preselected, so use `placeholder` rather than a disabled sentinel row
- Label it inline with `label` and `description` instead of composing a `Field` by hand
- Match a control row with `size` (`xsmall`, `small`, `medium`, `large`)
- Put an icon or a hint inside the trigger with `before` and `after`
- Collect several values at once with `multiple` — the trigger lists the selection and the popup keeps the checked state
- Soften the surface with `variant="ghost"` or fill the container with `w="full"`
- Tint it with a palette `color` (`red`, `blue`, …) — the hue paints the trigger and the popup together
- Mark it `required`, `disabled`, or `readOnly`
- Keep an open menu from getting lost in the page — it dims what's behind it, the way a dialog or drawer does. Pass `backdrop={false}` for a select that should sit quietly in a dense form

The trigger never grows past its container: a long value truncates instead.

An item's `children` draw the row in place of its `icon` / `label` / `description` block, so a row can hold any node. `label` stays required either way — it is what the trigger shows and what typeahead matches, which is why it is a string rather than a node. `description` takes a node too, for rows that only need a second line.

Drop `items` and pass children to compose the list yourself with `SelectItem`. The trigger still reads each item's `label` — Select harvests them off the children, since Base UI resolves that text from Root's `items` rather than from the rows — but a composed list never preselects its first option, so give it a `placeholder`. Wrap rows in `SelectGroup` with a `SelectGroupLabel` to label a run of them, and put a `SelectSeparator` between groups; labels still resolve from items inside a group.

When the trigger should read differently from the rows — a currency code where the row spells the currency out — pass `itemToStringLabel`. It formats the trigger's text from the selected value, each value in turn under `multiple`, and takes precedence over the item labels, exactly as it does in Base UI. The rows keep their own `label`.

`value` is not limited to strings. `Select<number>` (or any object type) types `items` and `SelectItem` by the same `Value`, so a numeric or object value reaches `onValueChange` unchanged. An object value needs `isItemEqualToValue` when the selection is not the same reference as the item, exactly as in Base UI. Base UI reads an object value's trigger text from the value itself, not from its `items` entry, so pass `itemToStringLabel` too unless the object carries its own `label`. Give an object-valued select a `name` and it also needs `itemToStringValue`, so the hidden input holds a useful value rather than serialized JSON; Select keys the rows by it too.

`SelectItem` takes Base UI's Item props — `className` (a string, merged with its own; style its state through `data-*` attributes), `ref`, event handlers, `data-*` — and so does each entry in `items`.

Leave `value` unset and the select runs itself; pass `value` and `onValueChange` to drive it yourself. Give it a `name` and a surrounding [`Form`](../form/README.md) publishes the matching entry of its `errors` map onto it.

The open popup dims the page behind it so it can't be lost in surrounding content. That is paint only — Base UI's `Root` is `modal` by default, so page scroll is locked and outside pointers are blocked whether or not the dimming is drawn, and `backdrop={false}` changes how the select looks, never how it behaves. It is the scrim Dialog and Drawer draw, the same colour at a lighter cover: a dialog owns the screen, where a select is still a field in a form the reader needs to keep their place in. `--globals-backdrop-subtle-opacity` sets that cover for every form and menu popup, and `--select-backdrop-opacity` for Select alone.

Slot overrides (`RootProps`, `TriggerProps`, `PortalProps`, `BackdropProps`, `PositionerProps`, `PopupProps`, `ListProps`, `ValueProps`, `IconProps`, `FieldProps`) reach the individual parts when a top-level prop isn't expressive enough. When a top-level prop and `RootProps` set the same key, the top-level prop wins. Select passes a top-level `aria-*` or `data-*` attribute to the trigger, and it wins over the same key in `TriggerProps`: the two values are not joined, so an `aria-describedby` set in both keeps only the top-level one.

The popup renders a [`Card`](../../../cards/src/card/README.md), so `PopupProps` takes the layout props `Card` spreads onto its container (`p`, `w`, `maxh`, ...) alongside Base UI's, though not its content slots like `title` or `footer`. It defaults to `p={2}`, `gap={0}`, and `w="full"`; pass any of them to change it. The rows sit inside the Card's inner container, so `gap`, `ax`, and `ay` on the popup don't move them. A `render` of your own replaces the `Card`, so layout props passed beside it reach your element as plain attributes.

`--popup-layer-popup-max-width`, `--popup-layer-item-muted-color` and `--forms-focus-color` work here as they do on [`Combobox`](../combobox/README.md). The muted colour reaches the `description` of an item too, when it is set on `:root` or the popup.

By default the popup opens over the trigger and scrolls the selected row into view, and a long list has arrows at its top and bottom edges that scroll it while hovered; Base UI hides the list's scrollbar while they are mounted, and shows the scrollbar instead of the arrows when the select is opened by touch. Pass `PositionerProps={{ alignItemWithTrigger: false }}` to anchor the popup below the trigger instead: Select then mounts no scroll arrows, so the list scrolls with a normal scrollbar for a mouse as well. The arrows follow that prop, not the position Base UI ends up using: when Base UI falls back to anchoring an aligned popup below the trigger on its own (a trigger near the top or bottom of the viewport, too little room, or a pinch-zoomed Safari), the arrows stay and the scrollbar stays hidden.

When the list is long enough to need filtering, reach for [`Combobox`](../combobox/README.md); when the typed value doesn't have to come from the list, [`Autocomplete`](../autocomplete/README.md).

Additional props are forwarded to the underlying Base UI [Select](https://base-ui.com/react/components/select), except DOM attributes — `aria-*` and `data-*` land on the trigger, which is the focusable element and the one carrying `role="combobox"`. That is where a name or a `data-*` hook belongs, and Base UI's `Root` renders no element to carry one.
