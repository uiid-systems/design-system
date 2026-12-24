# Layer

> Places its children on top of each other in the same spot. An optional offset shifts each child a fixed distance from the one before it.

```tsx
import { Layer } from "@uiid/design-system";

<Layer offset={{ x: 20 }}>
  <Avatar />
  <Avatar />
  <Avatar />
</Layer>;
```

`Layer` is also exported from `@uiid/layout`. Use it for overlap effects: stacked avatars, cards in a deck, or a badge anchored to a thumbnail. [`Stack`](/layout/stack.md) and [`Group`](/layout/group.md) separate children along an axis, and Layer overlaps them instead. It is built on [`Box`](/layout/box.md).

## Examples

### Overlapping

With no `offset`, every child sits at the same position.

```tsx
export const Stacked = () => (
  <Layer>
    <ExampleBox bg="tomato" />
    <ExampleBox bg="gold" />
    <ExampleBox bg="dodgerblue" />
  </Layer>
);
```

### Horizontal offset

`offset={{ x }}` moves each child that many px to the right of the one before it. The first child stays put, the second moves by `x`, the third by twice `x`, and so on.

```tsx
export const OffsetX = () => (
  <Layer offset={{ x: 20 }}>
    <ExampleBox bg="tomato" />
    <ExampleBox bg="gold" />
    <ExampleBox bg="dodgerblue" />
  </Layer>
);
```

### Vertical offset

`offset={{ y }}` does the same downwards.

```tsx
export const OffsetY = () => (
  <Layer offset={{ y: 20 }}>
    <ExampleBox bg="tomato" />
    <ExampleBox bg="gold" />
    <ExampleBox bg="dodgerblue" />
  </Layer>
);
```

### Diagonal offset

Set both `x` and `y` to cascade the children diagonally.

```tsx
export const Diagonal = () => (
  <Layer offset={{ x: 20, y: 20 }}>
    <ExampleBox bg="tomato" />
    <ExampleBox bg="gold" />
    <ExampleBox bg="dodgerblue" />
  </Layer>
);
```

### Children in a fragment

Offsets are worked out in CSS from each child's position among its siblings. Children inside a fragment are still direct DOM siblings, so they offset the same way with no wrapper elements.

```tsx
export const FragmentChildren = () => (
  <Layer offset={{ x: 20, y: 20 }}>
    <>
      <ExampleBox bg="tomato" />
      <ExampleBox bg="gold" />
      <ExampleBox bg="dodgerblue" />
    </>
  </Layer>
);
```

### Children from a component

The same holds for a component that returns a fragment.

```tsx
export const ComponentChildren = () => (
  <Layer offset={{ x: 20, y: 20 }}>
    <FragmentComponent />
  </Layer>
);

const FragmentComponent = () => (
  <>
    <ExampleBox bg="tomato" />
    <ExampleBox bg="gold" />
    <ExampleBox bg="dodgerblue" />
  </>
);
```

## Props

| Prop     | Type                         | Default | Description                                                      |
| -------- | ---------------------------- | ------- | ---------------------------------------------------------------- |
| `offset` | `{ x?: number; y?: number }` | none    | The distance in px that each child moves from the one before it. |

Every other prop goes to the underlying [`Box`](/layout/box.md), so the spacing, sizing and border props work on a Layer.

## Gotchas

- A Layer is `display: grid`, not flex. Every child claims the same grid cell.
- Each child moves by the offset times its index, counting from zero. The move is a CSS `transform`, set through the `--layer-offset-x` and `--layer-offset-y` variables on the Layer.
- The index comes from the CSS `sibling-index()` function, which counts DOM siblings. A wrapper element around several children counts as one child.
