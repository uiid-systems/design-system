# Text

> The typography primitive. It renders a string of text on the type scale, with props for size, weight, family, color and decoration. Every other component in the design system uses it for its text.

```tsx
import { Text } from "@uiid/design-system";

<Text size={2} weight="semibold">
  Account settings
</Text>;
```

`Text` is also exported from `@uiid/typography`. To style markdown or other HTML you don't control, use [`Prose`](../prose/README.md), which sets the scale and the spacing between elements for you.

## Examples

### Sizes

`size` is a step on the type scale, from `-1` to `6`. The low steps are for small and body text, and the high steps are for display text. Each step sets the font size, weight, line height and letter spacing together.

Steps `3` to `6` are fluid. Each shrinks where there is less room, down to halfway between its own size and step `2`, and is back at its full size once there is room for it. The room is the width of the nearest container, or of the window where no ancestor is one. Steps `-1` to `2` keep one size everywhere.

<!-- example: Scale -->

### Weights

`weight` is `thin`, `light`, `normal`, `medium`, `semibold` or `bold`. It overrides the weight that comes with the size step.

<!-- example: Weights -->

### Families

`family` is `sans`, `serif` or `mono`.

<!-- example: Families -->

### Colors

`color` takes a palette hue, such as `red` or `blue`. The text is painted in that hue's text color, which is legible on the page background.

<!-- example: Colors -->

### Emphasis

`emphasis` picks which of the hue's text colors to use. `default` reads on the page, `subtle` reads on the hue's tint, and `muted` reads on the hue's fill. With no `color`, emphasis uses `neutral`, and `emphasis="muted"` is the muted grey for secondary text on the page background.

<!-- example: Emphases -->

### Shades

`shade` paints the text in the page's `foreground` or `background` shade. Those are its only two values. For secondary text, use `emphasis="muted"`.

<!-- example: Shades -->

### Truncate

`truncate` keeps the text on one line and ends it with an ellipsis when it overflows. When the children are a string or a number, the full text is set as the `title`, so it shows on hover. To keep text on one line without an ellipsis, use `nowrap`.

<!-- example: Truncate -->

### Balanced wrapping

`balance` evens out the line lengths of wrapped text. Use it on headings.

<!-- example: Balance -->

### Inline code

A `<code>` inside a Text is styled as a small monospace chip, sized from the text around it.

<!-- example: InlineCode -->

### Nested text

A Text inside another Text inherits the size and family around it until its own `size` or `family` says otherwise. A bold word or a mono token inside a sentence stays on the sentence's step.

<!-- example: Nested -->

### As another element

Text renders a `<span>`. Pass an element to `render`, such as `<h1 />`, `<label />` or `<p />`, and the typography props go on that element.

<!-- example: Polymorphic -->

## Props

| Prop                                    | Type                                                                | Default  | Description                                                                            |
| --------------------------------------- | ------------------------------------------------------------------- | -------- | -------------------------------------------------------------------------------------- |
| `size`                                  | `-1 \| 0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6`                             | none     | The type scale step. A Text that no Text encloses is step `0`. A nested Text inherits. |
| `weight`                                | `"thin" \| "light" \| "normal" \| "medium" \| "semibold" \| "bold"` | none     | The font weight. Unset, the weight comes from the size step.                           |
| `family`                                | `"sans" \| "serif" \| "mono"`                                       | none     | The typeface. A Text that no Text encloses is `sans`. A nested Text inherits.          |
| `color`                                 | `PaletteColor`, such as `"red"` or `"blue"`                         | none     | The palette hue for the text.                                                          |
| `emphasis`                              | `"default" \| "muted" \| "subtle"`                                  | none     | Which of the hue's text colors to use. Uses `neutral` when no `color` is set.          |
| `shade`                                 | `"foreground" \| "background"`                                      | none     | Paints the text in the page's foreground or background shade.                          |
| `underline`                             | `boolean`                                                           | `false`  | Underlines the text.                                                                   |
| `strikethrough`                         | `boolean`                                                           | `false`  | Strikes through the text.                                                              |
| `uppercase`                             | `boolean`                                                           | `false`  | Renders the text in capitals.                                                          |
| `balance`                               | `boolean`                                                           | `false`  | Balances line lengths across wrapped lines.                                            |
| `nowrap`                                | `boolean`                                                           | `false`  | Keeps the text on one line, without an ellipsis.                                       |
| `truncate`                              | `boolean`                                                           | `false`  | Keeps the text on one line and ends it with an ellipsis when it overflows.             |
| `render`                                | `ReactElement`                                                      | `<span>` | The element to render as.                                                              |
| `m`, `mx`, `my`, `mt`, `mr`, `mb`, `ml` | `number \| "auto"`                                                  | none     | Margin, in spacing units.                                                              |
| `p`, `px`, `py`, `pt`, `pr`, `pb`, `pl` | `number`                                                            | none     | Padding, in spacing units.                                                             |

Every other prop goes to the rendered element, a `<span>` unless `render` says otherwise.

## Gotchas

- Text has no `gap` prop. To space its children, `render` a Stack or Group and put `gap` on that: `<Text render={<Stack gap={1} />}>`.
- `size` and `family` have no default value, which is how a nested Text can inherit. An unset prop writes no attribute. The step `0` and `sans` baseline is a zero-specificity CSS rule that only a top-level Text matches.
- An emphasis wins over `color` for the text color. `color` then only picks the hue the emphasis reads from.
- With `truncate`, a `title` you pass yourself is used instead of the derived one. No `title` is derived when the children are not a string or a number.
- `truncate` makes the element `display: block` with `max-width: 100%`, so it needs a container narrower than the text to clip.
- A fluid step measures the nearest ancestor with `container-type: inline-size`. A big heading inside a narrow container, such as a card that is one, is smaller than the same step on the page.
- Sizes `2` and up trim the text box to the cap height and the baseline, so the space above and below a heading is the space you set.
