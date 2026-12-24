# Box

> The base layout element. It is a flex container that takes its layout, spacing, size and border from props, and can render as any element.

```tsx
import { Box } from "@uiid/design-system";

<Box p={4} b={1}>
  Content
</Box>;
```

`Box` is also exported from `@uiid/layout`. Most layouts should use [`Stack`](/layout/stack.md) for a column or [`Group`](/layout/group.md) for a row, which are built on Box. Use Box directly when you need full flex control with no set direction, when you need a semantic element such as `<section>` or `<form>`, or when you are building a new layout primitive.

## Examples

### Alignment

`ax` aligns children along the main axis and `ay` along the cross axis. A Box is a row unless you pass `direction="column"`.

```tsx
export const Centered = () => (
  <Box ax="center" ay="center" h={240} {...commonProps}>
    Centered along both axes
  </Box>
);
```

### Spacing

`p` and `m` set padding and margin in spacing units. Each has per-side versions, such as `px`, `pt`, `mx` and `mb`, and `gap` sets the space between children.

```tsx
export const WithSpacing = () => (
  <Box p={4} m={2} {...commonProps}>
    Padding 4 on all sides, margin 2 around the box
  </Box>
);
```

### As another element

Pass an element to `render` and the Box renders as that element instead of a `<div>`.

```tsx
export const Polymorphic = () => (
  <Box render={<section />} p={4} {...commonProps}>
    Rendered as &lt;section&gt; instead of &lt;div&gt;
  </Box>
);
```

### Filling the leftover space

`grow` takes the space its siblings leave in a flex parent. It also zeroes the minimum size, so the Box can shrink below its content and a scrolling child scrolls inside it.

```tsx
export const Grow = () => (
  <Box direction="column" gap={2} h={240} p={2} {...commonProps}>
    <Box p={3} {...commonProps}>
      Header at its content height
    </Box>
    <Box grow p={3} {...commonProps}>
      grow takes the rest of the 240px column
    </Box>
  </Box>
);
```

### Rounded corners

`rounded` rounds all four corners to the global border radius. Pair it with `b={1}` for a border.

```tsx
export const Rounded = () => (
  <Box rounded p={4} {...commonProps}>
    Corners at the global border radius
  </Box>
);
```

## Props

| Prop                                    | Type                                                                                                           | Default | Description                                                                              |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------- |
| `render`                                | `ReactElement`                                                                                                 | `<div>` | The element to render as, such as `render={<section />}`.                                |
| `direction`                             | `"row" \| "column"`                                                                                            | row     | The flex direction.                                                                      |
| `ax`                                    | `"start" \| "center" \| "end" \| "stretch" \| "normal" \| "space-between" \| "space-around" \| "space-evenly"` | none    | Alignment of children along the main axis (`justify-content`).                           |
| `ay`                                    | `"start" \| "center" \| "end" \| "stretch" \| "baseline"`                                                      | none    | Alignment of children along the cross axis (`align-items`).                              |
| `flex`                                  | `number \| "auto" \| "none"`                                                                                   | none    | How the Box sizes against its siblings. A number is a grow ratio.                        |
| `gap`                                   | `number`                                                                                                       | none    | Space between children, in spacing units.                                                |
| `p`, `px`, `py`, `pt`, `pb`, `pl`, `pr` | `number`                                                                                                       | none    | Padding on all sides, the inline edges, the block edges, or one edge, in spacing units.  |
| `m`, `mx`, `my`, `mt`, `mb`, `ml`, `mr` | `number \| "auto"`                                                                                             | none    | Margin on all sides, the inline edges, the block edges, or one edge, in spacing units.   |
| `w`, `h`                                | `number \| "full" \| "screen" \| null`                                                                         | none    | Width and height, in px or a keyword. `null` writes no size.                             |
| `minw`, `maxw`, `minh`, `maxh`          | `number \| "full" \| "screen"`                                                                                 | none    | Minimum and maximum width and height, in px or a keyword.                                |
| `b`, `bx`, `by`, `bt`, `bb`, `bl`, `br` | `number`                                                                                                       | none    | Border width on all sides, the inline edges, the block edges, or one edge, in px.        |
| `evenly`                                | `boolean`                                                                                                      | `false` | Gives every child an equal share of the main axis. A child with its own `flex` keeps it. |
| `wrap`                                  | `boolean`                                                                                                      | `false` | Lets children wrap onto new lines instead of shrinking.                                  |
| `grow`                                  | `boolean`                                                                                                      | `false` | Takes the flex parent's leftover space, and can shrink below its content.                |
| `rounded`                               | `boolean`                                                                                                      | `false` | Rounds the corners to the global border radius.                                          |

Every other prop, including `className`, `style` and `ref`, goes to the rendered element.

## Styling

### Sizing keywords

- `"full"` fills the container. It is `100%`, then `-webkit-fill-available` (plus `-moz-available` on width) where the browser supports it. To fill the container width, use `w="full"`.
- `"screen"` is the small viewport, `100svw` or `100svh`. The height is the one with mobile browser chrome showing, so the Box never sits under a toolbar or resizes as the page scrolls.
- `null` on `w` or `h` writes no size at all. Pass it to release a default `w` or `h` that a component sets. `undefined` keeps the default.

### `flex`

- A number is a grow ratio from a zero basis, so `flex={2}` takes twice the space of a `flex={1}` sibling.
- `"auto"` sizes from content and flexes.
- `"none"` sizes from content and does not flex.

### How style props are applied

The spacing, sizing, border, alignment and `flex` props render as `data-ui-*` attributes, and the CSS in `@uiid/tokens` resolves them. Load `@uiid/tokens/globals.css` or `@uiid/design-system/globals.css`, or the props do nothing. Your own unlayered CSS overrides them from a class.

## Gotchas

- `grow` needs a parent with a bounded size along its axis. To fill the space under a fixed header, use `grow` in a sized column instead of `calc(100dvh - …)`.
- `grow` overrides a `flex` prop on the same Box.
- `rounded` does not clip. A child that paints to the edge keeps its square corners.
- `rounded` always uses `--globals-border-radius`. For another radius, use a class.
- `100svw` counts the vertical scrollbar, so on a page that scrolls vertically `w="screen"` overflows sideways.
- There is no prop for a fixed aspect ratio. Use a class.
