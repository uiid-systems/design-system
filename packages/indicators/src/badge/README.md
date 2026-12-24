# Badge

> A small, bold label, usually on a filled pill. It marks a count, a state or a category next to the thing it describes.

```tsx
import { Badge } from "@uiid/design-system";

<Badge color="green">New</Badge>;
```

`Badge` is also exported from `@uiid/indicators`. Use it to tag an item with a short word or a number, such as "New", "Beta" or "3". For a dot instead of a pill, or for a label inside running text, use [`Status`](../status/README.md).

## Examples

### Basic

Without a `color`, a badge uses the page's own shades.

<!-- example: Default -->

### Variants

`variant` picks the surface. `solid` fills it and is the default. `subtle` tints it and adds a border. `ghost` drops the surface and colors only the text.

<!-- example: Variants -->

### Sizes

`size` is `small`, `medium` (the default) or `large`. It sets the padding. The label stays on text step `-1` in bold at every size.

<!-- example: Sizes -->

### Colors

`color` takes a palette hue. The surface, border and text all come from that hue, in every variant.

<!-- example: Colors -->

### Monospace figures

`family` sets the label's typeface, as on [`Text`](../../../typography/src/text/README.md). `family="mono"` gives every digit the same width, so figures line up down a column.

<!-- example: Mono -->

### A count

A badge that holds only a number needs a name for screen readers. Give it an `aria-label` that says what the number counts, and a `role` so the label is announced.

<!-- example: Count -->

### With a status dot or an icon

Lead the label with a dot-only [`Status`](../status/README.md) or an icon. Children sit in one centered row with a small gap. A bare `svg` is sized to the badge, so pass an icon without a `size`.

<!-- example: WithStatus -->

An icon works the same way:

```tsx
<Badge>
  <CircleCheckIcon />
  Paid
</Badge>
```

## Props

| Prop      | Type                                        | Default    | Description                                       |
| --------- | ------------------------------------------- | ---------- | ------------------------------------------------- |
| `variant` | `"solid" \| "subtle" \| "ghost"`            | `"solid"`  | How the surface is drawn.                         |
| `size`    | `"small" \| "medium" \| "large"`            | `"medium"` | The padding.                                      |
| `color`   | `PaletteColor`, such as `"red"` or `"blue"` | none       | The palette hue for the surface, border and text. |
| `family`  | `"sans" \| "serif" \| "mono"`               | none       | The label's typeface. `mono` lines digits up.     |

Every other prop goes to the root, which is a [`Group`](../../../layout/src/group/README.md), so it takes layout props such as `gap`, `p`, `ax` and `ay`. The root defaults to `ay="center"`.

## Styling

### What each variant draws

| `variant` | With a `color`                         | Without one                                             |
| --------- | -------------------------------------- | ------------------------------------------------------- |
| `solid`   | The hue's fill                         | `foreground` pill with `background` text                |
| `subtle`  | The hue's tint, with a border to match | Grey `surface` pill with a border and `foreground` text |
| `ghost`   | The hue's text, with no surface        | `foreground` text, with no surface                      |

In light mode a subtle `neutral` badge fills with neutral's `--palette-tint-hover`, not its `--palette-tint`. That tint is the white Card surface in light mode and would all but disappear into the page.

### Tokens

Padding, radius and the icon row read the `--badge-*` tokens: `--badge-border-radius`, `--badge-size-{sm,md,lg}-padding-{x,y}`, `--badge-gap` and `--badge-icon-size`.

## Accessibility

- **A number on its own needs a name.** A badge carrying only a number has no meaning for a screen reader. Give it an `aria-label` that says what the number counts, and a `role` so the label is announced: `<Badge family="mono" role="status" aria-label="3 unread messages">3</Badge>`.

## Gotchas

- A badge is a `<div>`, so it does not belong inside a paragraph. For an inline dot in running text, use [`Status`](../status/README.md).
- `ghost` has no surface of its own, and its text is measured against the page. Use it on the page, not on a tinted, filled or inverted surface such as a tooltip.
- Don't put a colored `Status` in a `solid` badge. A colored Status is drawn in the same fill as a colored `solid` badge, so its dot disappears into a badge of its own hue, and it is hard to see on an uncolored `solid` one. Pair it with `subtle` or `ghost`.
- Each child is its own item in the label row. A label that mixes text and elements, such as `Plan: <strong>Pro</strong>`, is spaced by the row's gap and not by its own spaces. Wrap a rich label in one `<span>` to keep it together.
- The space between an icon and the label comes from the label row (`--badge-gap`), not from the root's `gap`.
- Badge's color treatment is shared with [`Avatar`](../avatar/README.md), which reads the same `badgeColorStyles` map. An Avatar gets the tint and text color of a `subtle` Badge, without the border or the `neutral` exception.
