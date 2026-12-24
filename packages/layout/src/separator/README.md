# Separator

> A single line that divides sibling content, horizontally or vertically. Give it children and the line splits into two segments around them.

```tsx
import { Separator } from "@uiid/design-system";

<Separator />;
```

`Separator` is also exported from `@uiid/layout`. Put it in a [`Stack`](../stack/README.md) for a horizontal rule between rows, or in a [`Group`](../group/README.md) for a vertical rule between columns.

## Examples

### Horizontal

A Separator is horizontal by default. It is 1px high and as wide as its container.

<!-- example: Horizontal -->

### Vertical

`orientation="vertical"` draws a 1px line as tall as its container, for dividing content in a row.

<!-- example: Vertical -->

### With content

Pass `children` to frame inline content between two line segments, such as "OR" between sign-in options.

<!-- example: WithChildren -->

### Shades

`shade` sets the line color from the shade scale. Without it the line uses the global border color.

<!-- example: Shades -->

## Props

| Prop          | Type                                                                             | Default        | Description                                                      |
| ------------- | -------------------------------------------------------------------------------- | -------------- | ---------------------------------------------------------------- |
| `orientation` | `"horizontal" \| "vertical"`                                                     | `"horizontal"` | The direction of the line.                                       |
| `shade`       | `"background" \| "surface" \| "accent" \| "halftone" \| "muted" \| "foreground"` | none           | The line color. Without it the line is `--globals-border-color`. |
| `children`    | `ReactNode`                                                                      | none           | Content shown between two line segments.                         |

Without children, every other prop goes to the underlying [Base UI Separator](https://base-ui.com/react/components/separator), which renders as a [`Box`](../box/README.md), so the Box spacing and sizing props work. With children, every other prop goes to the element that wraps the two lines and the content.

## Accessibility

- **It has the `separator` role.** The element has `role="separator"` and an `aria-orientation` that matches `orientation`, with or without children.

## Gotchas

- With children, a horizontal Separator is a [`Group`](../group/README.md) with `w="full"`, and a vertical one is a [`Stack`](../stack/README.md) with `h="full"`. `className` goes on that wrapper, not on the lines.
- String children are wrapped in a `<span>` with the default text style. Any other children render as they are.
- `render` is ignored when the Separator has children.
