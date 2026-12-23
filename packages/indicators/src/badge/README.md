# Badge

> A small, bold label, usually on a filled pill. Marks a count, a state, or a category next to the thing it describes.

Use Badge when you want to:

- Tag an item with a short word or a number — "New", "Beta", "3"
- Set the padding with `size` (`small`, `medium`, `large`); the label stays on step `-1` in bold at every size, and `medium` is the default
- Color it with a palette `color` (`red`, `blue`, …) — the surface, border and text all come from that hue. Without one it uses the page's own shades
- Pick the surface with `variant`: `solid` fills it (the default), `subtle` tints it and adds a border, and `ghost` drops it and colors only the text
- Set the label's typeface with `family` (`sans`, `serif`, `mono`), as on [Text](../../../typography/src/text/README.md). `family="mono"` gives every digit the same width, so figures line up down a column: `<Badge family="mono">12.4%</Badge>`
- Lead the label with an icon or a dot-only [Status](../status/README.md): `<Badge><CircleCheckIcon />Paid</Badge>`. Children sit in one centred row with a small gap, and a bare `svg` is sized to the badge, so pass the icon without a `size`. Each child is its own item in that row, so a label mixing text and elements (`Plan: <strong>Pro</strong>`) is spaced by the gap rather than by its own spaces; wrap a rich label in one `<span>` to keep it together

| `variant` | With a `color`                         | Without one                                             |
| --------- | -------------------------------------- | ------------------------------------------------------- |
| `solid`   | The hue's fill                         | `foreground` pill with `background` text                |
| `subtle`  | The hue's tint, with a border to match | Grey `surface` pill with a border and `foreground` text |
| `ghost`   | The hue's text, with no surface        | `foreground` text, with no surface                      |

In light mode a subtle `neutral` badge fills with neutral's `--palette-tint-hover` rather than its `--palette-tint`, which is the white Card surface there and would all but disappear into the page.

`ghost` has no surface of its own and its text is measured against the page, so use it there, not on a tinted, filled or inverted surface such as a tooltip. A colored Status is drawn in the same fill as a colored `solid` badge, so its dot disappears into one of its own hue, and it is hard to see on an uncolored `solid` one; pair it with `subtle` or `ghost` instead.

The root renders a `Group`, so it takes layout props (`gap`, `p`, `ax`, `ay`, …). It defaults to `ay="center"`; pass it to change that. Spacing between an icon and the label comes from the label row, not the root's `gap`. Remaining props are forwarded to the root.

A badge is a `<div>`, so it does not belong inside a paragraph. For an inline dot in running text, use [Status](../status/README.md).

A badge carrying only a number has no meaning for a screen reader on its own. Give it an `aria-label` that says what the number counts, and a `role` so the label is announced: `<Badge family="mono" role="status" aria-label="3 unread messages">3</Badge>`.

Badge's colour treatment is shared: Avatar reads the same `badgeColorStyles`, so an Avatar wears the tint and text color of a `subtle` Badge, without the border or the `neutral` exception. Padding, radius and the icon row read the `--badge-*` tokens (`--badge-border-radius`, `--badge-size-{sm,md,lg}-padding-{x,y}`, `--badge-gap`, `--badge-icon-size`).
