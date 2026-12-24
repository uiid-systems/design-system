# Stack

> A vertical flex layout. Children flow in a column, top to bottom, and fill its width by default.

```tsx
import { Stack } from "@uiid/design-system";

<Stack gap={4}>
  <Input />
  <Input />
  <Button>Save</Button>
</Stack>;
```

`Stack` is also exported from `@uiid/layout`. Use it for form fields, content blocks and lists. For a row, use [`Group`](/layout/group.md). Both are built on [`Box`](/layout/box.md).

## Examples

### Stretched children

`ax` defaults to `stretch`, so each child fills the column's width. This is the usual layout for a form. Pass `ax="start"` to let children shrink to their content.

```tsx
export const Stretched = () => (
  <Stack gap={2} w="full">
    <ExampleBox bg="tomato" />
    <ExampleBox bg="gold" />
    <ExampleBox bg="dodgerblue" />
  </Stack>
);
```

### Alignment

`ax` aligns children horizontally and `ay` aligns them vertically. `ay` needs a Stack that is taller than its content to have an effect.

```tsx
export const Centered = () => (
  <Stack ax="center" ay="center" gap={2} h={240} w="full">
    <ExampleBox bg="tomato" w={120} />
    <ExampleBox bg="gold" w={120} />
    <ExampleBox bg="dodgerblue" w={120} />
  </Stack>
);
```

### As another element

Pass an element to `render` and the Stack renders as that element instead of a `<div>`.

```tsx
export const Polymorphic = () => (
  <Stack render={<section />} gap={2}>
    Rendered as &lt;section&gt; instead of &lt;div&gt;
  </Stack>
);
```

### Framed as a panel

`b={1}` adds a border and `rounded` applies the global border radius.

```tsx
export const Rounded = () => (
  <Stack rounded b={1} p={4} gap={2}>
    <ExampleBox bg="tomato" w={120} />
    <ExampleBox bg="gold" w={120} />
  </Stack>
);
```

## Props

Stack changes `ax` and `ay` and removes `direction`. Otherwise it takes every [`Box`](/layout/box.md#props) prop, and these are the ones you will use most.

| Prop      | Type                                                                                                           | Default     | Description                                                                                   |
| --------- | -------------------------------------------------------------------------------------------------------------- | ----------- | --------------------------------------------------------------------------------------------- |
| `ax`      | `"start" \| "center" \| "end" \| "stretch" \| "baseline"`                                                      | `"stretch"` | Horizontal alignment of children.                                                             |
| `ay`      | `"start" \| "center" \| "end" \| "stretch" \| "normal" \| "space-between" \| "space-around" \| "space-evenly"` | none        | Vertical alignment and distribution of children.                                              |
| `gap`     | `number`                                                                                                       | none        | Space between children, in spacing units.                                                     |
| `flex`    | `number \| "auto" \| "none"`                                                                                   | none        | How the Stack sizes against its siblings, such as a `flex={1}` column beside a fixed sidebar. |
| `rounded` | `boolean`                                                                                                      | `false`     | Rounds the corners to the global border radius.                                               |
| `render`  | `ReactElement`                                                                                                 | `<div>`     | The element to render as.                                                                     |

Every other prop goes to the underlying [`Box`](/layout/box.md), which covers the rest of the spacing, sizing and border props.

## Gotchas

- `ax` and `ay` name the screen axis, not the CSS property. Stack swaps them internally, so `ax` takes the cross-axis values (`start`, `center`, `end`, `stretch`, `baseline`) and `ay` takes the distribution values (`space-between` and the rest). This is the reverse of Group. `<Stack ax="space-between">` is a type error, so use `ay`.
- Stack takes no `direction`. For a row, use `Group`.
- A Stack is `inline-flex`, so on its own it sizes to its content. Inside a stretching parent, such as another Stack, it already fills the width. Add `w="full"` when it should fill a parent that doesn't stretch it.
- `wrap` only acts once the Stack has a bounded height, because a column wraps into new columns, not new rows. For items that flow onto new lines, use `Group` with `wrap`.
