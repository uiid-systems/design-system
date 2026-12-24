# Separator

> A single line that divides sibling content, horizontally or vertically. Give it children and the line splits into two segments around them.

```tsx
import { Separator } from "@uiid/design-system";

<Separator />;
```

`Separator` is also exported from `@uiid/layout`. Put it in a [`Stack`](/layout/stack.md) for a horizontal rule between rows, or in a [`Group`](/layout/group.md) for a vertical rule between columns.

## Examples

### Horizontal

A Separator is horizontal by default. It is 1px high and as wide as its container.

```tsx
export const Horizontal = () => (
  <Stack gap={4} w="full" maxw={400}>
    <ExampleBox bg="tomato" h={48} />
    <Separator shade="halftone" />
    <ExampleBox bg="gold" h={48} />
  </Stack>
);
```

### Vertical

`orientation="vertical"` draws a 1px line as tall as its container, for dividing content in a row.

```tsx
export const Vertical = () => (
  <Group ay="stretch" gap={4} h={160}>
    <ExampleBox bg="tomato" w={80} />
    <Separator shade="halftone" orientation="vertical" />
    <ExampleBox bg="gold" w={80} />
  </Group>
);
```

### With content

Pass `children` to frame inline content between two line segments, such as "OR" between sign-in options.

```tsx
export const WithChildren = () => (
  <Stack gap={4} w="full" maxw={400}>
    <ExampleBox bg="dodgerblue" h={48} />
    <Separator shade="halftone">
      <Box px={2}>
        <strong>OR</strong>
      </Box>
    </Separator>
    <ExampleBox bg="mediumseagreen" h={48} />
  </Stack>
);
```

### Shades

`shade` sets the line color from the shade scale. Without it the line uses the global border color.

```tsx
export const Shades = () => (
  <Stack gap={4} w="full" maxw={400}>
    {SHADES.map((shade) => (
      <Stack key={shade} gap={1} w="full">
        <Box>{shade}</Box>
        <Separator shade={shade} />
      </Stack>
    ))}
  </Stack>
);
```

## Props

| Prop          | Type                                                                             | Default        | Description                                                      |
| ------------- | -------------------------------------------------------------------------------- | -------------- | ---------------------------------------------------------------- |
| `orientation` | `"horizontal" \| "vertical"`                                                     | `"horizontal"` | The direction of the line.                                       |
| `shade`       | `"background" \| "surface" \| "accent" \| "halftone" \| "muted" \| "foreground"` | none           | The line color. Without it the line is `--globals-border-color`. |
| `children`    | `ReactNode`                                                                      | none           | Content shown between two line segments.                         |

Without children, every other prop goes to the underlying [Base UI Separator](https://base-ui.com/react/components/separator), which renders as a [`Box`](/layout/box.md), so the Box spacing and sizing props work. With children, every other prop goes to the element that wraps the two lines and the content.

## Accessibility

- **It has the `separator` role.** The element has `role="separator"` and an `aria-orientation` that matches `orientation`, with or without children.

## Gotchas

- With children, a horizontal Separator is a [`Group`](/layout/group.md) with `w="full"`, and a vertical one is a [`Stack`](/layout/stack.md) with `h="full"`. `className` goes on that wrapper, not on the lines.
- String children are wrapped in a `<span>` with the default text style. Any other children render as they are.
- `render` is ignored when the Separator has children.
