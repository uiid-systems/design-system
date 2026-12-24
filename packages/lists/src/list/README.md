# List

> A vertical list of items. Pass an array when you have data, or compose the rows yourself when you need a custom layout.

```tsx
import { List } from "@uiid/design-system";

<List items={[{ label: "Home" }, { label: "About" }, { label: "Contact" }]} />;
```

`List`, `ListItem`, `ListGroup`, `ListGroupHeader`, `ListLabel` and `ListDescription` are also exported from `@uiid/lists`.

## Examples

### From an array

`items` renders one row per entry. An entry with a `label` is a `ListItem`.

<!-- example: Default -->

### With icons

`icon` on an entry puts an icon before its label. Pass the icon component itself, not an element.

<!-- example: WithIcons -->

### With descriptions

`description` adds a second, muted line under the label.

<!-- example: WithDescriptions -->

### With a heading

`category` on the List puts a heading above it, and `icon` puts an icon beside that heading.

<!-- example: WithCategory -->

### Nested groups

An entry with its own `items` is a `ListGroup`: a `category` heading, an optional `icon`, and the rows under it. Nest groups to build a tree.

<!-- example: NestedGroups -->

### Markers

`marker` picks the bullet style. `"none"` is the default and draws no marker. `"disc"` and `"square"` draw bullets. `"decimal"` numbers the rows and renders an `<ol>`, with an `<ol>` for each nested group too. A group's own items restart at 1.

<!-- example: Markers -->

### Composed by hand

Pass `ListItem` and `ListGroup` as children in place of `items`. Both shapes give the same rows. `items` is the fast path for data, and children are for custom layouts.

<!-- example: Composable -->

## Props

| Prop         | Type                                         | Default  | Description                                                                             |
| ------------ | -------------------------------------------- | -------- | --------------------------------------------------------------------------------------- |
| `items`      | `(ListItemProps \| ListGroupProps)[]`        | none     | The rows to render. When set, `children` are not rendered.                              |
| `marker`     | `"none" \| "disc" \| "decimal" \| "square"`  | `"none"` | The bullet style. `"decimal"` renders an `<ol>`, the others a `<ul>`.                   |
| `category`   | `string`                                     | none     | A heading above the list.                                                               |
| `icon`       | `Icon`                                       | none     | An icon beside the heading. Only renders with a `category`.                             |
| `ItemProps`  | `Partial<ListItemProps>`                     | none     | Defaults for every item, including items in nested groups. An item's own props win.     |
| `GroupProps` | `StackProps` without `children` and `render` | none     | Props for the root of every group, including nested ones, such as `className` or `gap`. |

Every other prop goes to the root `<ul>` or `<ol>`, which is a [`Stack`](../../../layout/src/stack/README.md), so it takes layout props such as `gap`, `ax` and `ay`.

### ListItem

A single row. It renders an `<li>`.

| Prop          | Type        | Default | Description                                                                             |
| ------------- | ----------- | ------- | --------------------------------------------------------------------------------------- |
| `label`       | `ReactNode` | none    | The row's text.                                                                         |
| `description` | `ReactNode` | none    | A second line under the label.                                                          |
| `icon`        | `Icon`      | none    | An icon before the label.                                                               |
| `children`    | `ReactNode` | none    | Takes over the row's contents. `label`, `description` and `icon` are then not rendered. |

Every other prop goes to the row, which is a [`Group`](../../../layout/src/group/README.md), so it takes layout props.

### ListGroup

A labelled group of rows. Nest groups to build trees.

| Prop         | Type                                         | Default  | Description                                                  |
| ------------ | -------------------------------------------- | -------- | ------------------------------------------------------------ |
| `items`      | `(ListItemProps \| ListGroupProps)[]`        | required | The rows in the group.                                       |
| `category`   | `string`                                     | none     | The heading text.                                            |
| `icon`       | `Icon`                                       | none     | An icon beside the heading.                                  |
| `ItemProps`  | `Partial<ListItemProps>`                     | none     | Defaults for every item in this group and its nested groups. |
| `GroupProps` | `StackProps` without `children` and `render` | none     | Props for this group's root and every nested group's root.   |

### Other parts

| Part              | What it is                                                                                                                             |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `ListGroupHeader` | A group's heading row: the `icon`, and the `category` as an `<h3>`. Takes `category` and `icon`. Renders nothing without a `category`. |
| `ListLabel`       | The `Text` a `ListItem` renders for `label`. Use it to rebuild that text in a row whose `children` take over the contents.             |
| `ListDescription` | The `Text` a `ListItem` renders for `description`, for the same use.                                                                   |

## Composition

### Shared defaults

`ItemProps` sets defaults for every item, and `GroupProps` sets props for every group's root `Stack`, such as `gap` or `className`. Both reach nested groups. An entry's own props win, and `className` joins the inherited one instead of replacing it.

### Links and other interactive rows

Inside a `List`, keep the `<li>` and put the interactive element in it:

```tsx
<ListItem>
  <a href="/docs">Docs</a>
</ListItem>
```

### Collapsible lists

`ListGroup` is visual only and does not collapse. For a collapsible list, wrap a `List` in your own `Collapsible` from `@uiid/interactive`.

### In form controls

`Select`, `Combobox` and `Autocomplete` from `@uiid/forms` render their dropdown options as `ListItem` through the Base UI render system. The options inherit list-item styling and get `data-highlighted` and `data-selected` from Base UI's state, so any CSS that targets those attributes works.

## Gotchas

### Marked lists

- With a `marker`, every row's `<li>` is a native list item, so the browser draws and counts the marker. It does this the same way for a `label`, an `icon` row (the marker sits beside the icon), composed `children` and a `ListGroup`.
- A list item can't also be a flex container. In a marked list the row's layout props (`ax`, `ay`, `gap`, spacing and sizing) move to an inner flex element, so the row keeps its layout. `className`, `render` and DOM attributes stay on the `<li>`.
- Because of that, flex CSS you attach through `className` won't reach the flex element in a marked list, and flex-item props such as `grow` act on the inner element.
- A `List` nested inside a row follows its own `marker`, so an unmarked one stays unmarked.

### Markup

- `render` on a `ListItem` replaces the `<li>` itself. A `<ul>` or `<ol>` may only hold `<li>` children, so don't pass `render={<a />}` to a row of a plain `List`.
- `ListGroupHeader` is a `div`, not an `<li>`. Place it inside a `ListItem`'s children, never directly in a `List`'s `<ul>` or `<ol>`.
