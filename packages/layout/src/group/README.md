# Group

> A horizontal flex layout. Children flow in a row, left to right.

```tsx
import { Group } from "@uiid/design-system";

<Group gap={2} ay="center">
  <Icon />
  <Text>Label</Text>
</Group>;
```

`Group` is also exported from `@uiid/layout`. Use it for a toolbar, a cluster of buttons, or an icon beside text. For a column, use [`Stack`](../stack/README.md). Both are built on [`Box`](../box/README.md).

## Examples

### Alignment

`ax` aligns children along the row and `ay` aligns them across it. Use `ay="center"` to vertically center children of different heights.

<!-- example: Centered -->

### Even widths

`evenly` gives every child an equal share of the row.

<!-- example: Evenly -->

### Proportional widths

Put `flex` on each child to size the children against each other. `flex={2}` takes twice the space of a `flex={1}` sibling, and `flex="none"` keeps a child at its content size.

<!-- example: Proportional -->

### Wrapping

`wrap` lets children flow onto new lines when they run out of room.

<!-- example: Wrapped -->

### As another element

Pass an element to `render` and the Group renders as that element instead of a `<div>`.

<!-- example: Polymorphic -->

### Framed as a bar

`b={1}` adds a border and `rounded` applies the global border radius.

<!-- example: Rounded -->

## Props

Group has no props of its own. It takes every [`Box`](../box/README.md#props) prop, and these are the ones you will use most.

| Prop      | Type                                                                                                           | Default | Description                                     |
| --------- | -------------------------------------------------------------------------------------------------------------- | ------- | ----------------------------------------------- |
| `ax`      | `"start" \| "center" \| "end" \| "stretch" \| "normal" \| "space-between" \| "space-around" \| "space-evenly"` | none    | Alignment of children along the row.            |
| `ay`      | `"start" \| "center" \| "end" \| "stretch" \| "baseline"`                                                      | none    | Alignment of children across the row.           |
| `gap`     | `number`                                                                                                       | none    | Space between children, in spacing units.       |
| `evenly`  | `boolean`                                                                                                      | `false` | Gives every child an equal share of the row.    |
| `wrap`    | `boolean`                                                                                                      | `false` | Lets children wrap onto new lines.              |
| `rounded` | `boolean`                                                                                                      | `false` | Rounds the corners to the global border radius. |
| `render`  | `ReactElement`                                                                                                 | `<div>` | The element to render as.                       |

Every other prop goes to the underlying [`Box`](../box/README.md), which covers the rest of the spacing, sizing and border props.

## Gotchas

- A child that names its own `flex` keeps it under `evenly`. `evenly` only sizes the children that have none.
