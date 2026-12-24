# Sortable

> A list the user reorders by dragging, with a pointer, a finger or the keyboard. Built on dnd-kit.

```tsx
import {
  Sortable,
  SortableContent,
  SortableItem,
  SortableItemHandle,
} from "@uiid/design-system";
import { GripVerticalIcon } from "@uiid/icons/grip-vertical";

<Sortable
  value={items}
  onValueChange={setItems}
  getItemValue={(item) => item.id}
>
  <SortableContent>
    {items.map((item) => (
      <SortableItem key={item.id} value={item.id}>
        <SortableItemHandle aria-label={`Reorder ${item.title}`}>
          <GripVerticalIcon />
        </SortableItemHandle>
        {item.title}
      </SortableItem>
    ))}
  </SortableContent>
</Sortable>;
```

`Sortable` and its parts are also exported from `@uiid/interactive`. You hold the order yourself: pass the array as `value` and take the new array from `onValueChange`.

## Examples

### Basic

Each `SortableItem` sits inside `SortableContent` and takes its id as `value`. `SortableItemHandle` is the grip the user drags. Drag the grip, or focus it and use Space and the arrow keys.

```tsx
export const Default = () => {
  const [items, setItems] = useState<Item[]>(VERTICAL_ITEMS);

  return (
    <Sortable
      value={items}
      onValueChange={setItems}
      getItemValue={(item) => item.id}
    >
      <SortableContent>
        <Stack gap={2}>
          {items.map((item) => (
            <SortableItem key={item.id} value={item.id}>
              <Row title={item.title} grip={<Handle title={item.title} />} />
            </SortableItem>
          ))}
        </Stack>
      </SortableContent>
    </Sortable>
  );
};
```

### A list of strings

`value` can hold strings or numbers, which serve as their own ids, so no `getItemValue` is needed. Objects need `getItemValue` to return each one's id.

```tsx
export const Strings = () => {
  const [items, setItems] = useState(["Apples", "Pears", "Plums"]);

  return (
    <Sortable value={items} onValueChange={setItems}>
      <SortableContent>
        <Stack gap={2}>
          {items.map((item) => (
            <SortableItem key={item} value={item} asHandle>
              <Tile title={item} />
            </SortableItem>
          ))}
        </Stack>
      </SortableContent>
    </Sortable>
  );
};
```

### Horizontal

`orientation="horizontal"` sorts a row. `asHandle` makes the whole item the handle, with no separate grip.

```tsx
export const Horizontal = () => {
  const [items, setItems] = useState<Item[]>(HORIZONTAL_ITEMS);

  return (
    <Sortable
      value={items}
      onValueChange={setItems}
      getItemValue={(item) => item.id}
      orientation="horizontal"
    >
      <SortableContent>
        <Group gap={2}>
          {items.map((item) => (
            <SortableItem key={item.id} value={item.id} asHandle>
              <Tile title={item.title} />
            </SortableItem>
          ))}
        </Group>
      </SortableContent>
    </Sortable>
  );
};
```

### Grid

`orientation="mixed"` lets items move on both axes, for a wrapping grid.

```tsx
export const Grid = () => {
  const [items, setItems] = useState<Item[]>(GRID_ITEMS);

  return (
    <Sortable
      value={items}
      onValueChange={setItems}
      getItemValue={(item) => item.id}
      orientation="mixed"
    >
      <SortableContent>
        <Group gap={2} wrap maxw={320}>
          {items.map((item) => (
            <SortableItem key={item.id} value={item.id} asHandle>
              <Tile title={item.title} />
            </SortableItem>
          ))}
        </Group>
      </SortableContent>
    </Sortable>
  );
};
```

### Disabled items

`disabled` on a `SortableItem` locks it in place. Its handle is disabled with it, and the item dims.

```tsx
export const Disabled = () => {
  const [items, setItems] = useState<Item[]>(VERTICAL_ITEMS);

  return (
    <Sortable
      value={items}
      onValueChange={setItems}
      getItemValue={(item) => item.id}
    >
      <SortableContent>
        <Stack gap={2}>
          {items.map((item) => (
            <SortableItem
              key={item.id}
              value={item.id}
              disabled={item.id === "1"}
            >
              <Row title={item.title} grip={<Handle title={item.title} />} />
            </SortableItem>
          ))}
        </Stack>
      </SortableContent>
    </Sortable>
  );
};
```

### Drag overlay

`SortableOverlay` shows a copy of the item under the pointer while the item itself holds its place. A function child receives `{ value }`, the id of the item being dragged.

```tsx
export const Overlay = () => {
  const [items, setItems] = useState<Item[]>(VERTICAL_ITEMS);

  return (
    <Sortable
      value={items}
      onValueChange={setItems}
      getItemValue={(item) => item.id}
    >
      <SortableContent>
        <Stack gap={2}>
          {items.map((item) => (
            <SortableItem key={item.id} value={item.id}>
              <Row title={item.title} grip={<Handle title={item.title} />} />
            </SortableItem>
          ))}
        </Stack>
      </SortableContent>
      <SortableOverlay>
        {({ value }) => {
          const item = items.find((entry) => entry.id === value);
          return item ? (
            <Row title={item.title} grip={<GripVerticalIcon />} />
          ) : null;
        }}
      </SortableOverlay>
    </Sortable>
  );
};
```

## Props

### Sortable props

| Prop            | Type                                    | Default            | Description                                                                          |
| --------------- | --------------------------------------- | ------------------ | ------------------------------------------------------------------------------------ |
| `value`         | `T[]`                                   | none               | Required. The items, in order.                                                       |
| `onValueChange` | `(items: T[]) => void`                  | none               | Called with the reordered array when an item is dropped in a new place.              |
| `onMove`        | `(event) => void`                       | none               | Called in place of `onValueChange`, with `activeIndex` and `overIndex` on the event. |
| `getItemValue`  | `(item: T) => UniqueIdentifier`         | none               | Returns an item's id. Required when the items are objects.                           |
| `orientation`   | `"vertical" \| "horizontal" \| "mixed"` | `"vertical"`       | The axis the drag is held to. `mixed` allows both.                                   |
| `strategy`      | dnd-kit `SortingStrategy`               | from `orientation` | Overrides the sorting strategy.                                                      |
| `flatCursor`    | `boolean`                               | `false`            | Keeps the default cursor on the overlay instead of `grabbing`.                       |

Every other prop goes to dnd-kit's [`DndContext`](https://docs.dndkit.com/api-documentation/context-provider), including `modifiers`, `collisionDetection` and `sensors`. Your `onDragStart`, `onDragEnd` and `onDragCancel` still run, before Sortable's own handling.

### SortableContent

| Prop       | Type                      | Default         | Description                                   |
| ---------- | ------------------------- | --------------- | --------------------------------------------- |
| `strategy` | dnd-kit `SortingStrategy` | from `Sortable` | Overrides the sorting strategy for this list. |

Every other prop goes to its `<div>`.

### SortableItem

| Prop       | Type               | Default | Description                                           |
| ---------- | ------------------ | ------- | ----------------------------------------------------- |
| `value`    | `UniqueIdentifier` | none    | Required. The item's id. Must not be an empty string. |
| `asHandle` | `boolean`          | `false` | Makes the whole item the drag handle.                 |
| `disabled` | `boolean`          | `false` | Locks the item in place and disables its handle.      |

Every other prop goes to its `<div>`.

### SortableItemHandle

`SortableItemHandle` adds no props of its own. It renders a `<button type="button">` and takes that element's props. Its `disabled` defaults to the item's.

### SortableOverlay

| Prop        | Type                                      | Default         | Description                                                  |
| ----------- | ----------------------------------------- | --------------- | ------------------------------------------------------------ |
| `container` | `Element \| DocumentFragment \| null`     | `document.body` | The element the overlay is rendered into.                    |
| `children`  | `ReactNode \| (({ value }) => ReactNode)` | none            | The dragged copy. A function receives the dragged item's id. |

Every other prop goes to dnd-kit's `DragOverlay`.

## Composition

- `SortableContent` can wrap any layout, such as a [`Stack`](../layout/stack.md) or a wrapping [`Group`](../layout/group.md).
- A `SortableItem` can also sit inside `SortableOverlay`, to render the dragged copy as an item too.
- `orientation` picks three things: the axis the drag is held to, the sorting strategy and the collision detection. `modifiers`, `strategy` and `collisionDetection` override each one.
- To move the items yourself, pass `onMove`. It receives dnd-kit's drag-end event with `activeIndex` and `overIndex` added, and `onValueChange` is then not called.

## Styling

- Each part writes `data-slot`: `sortable-content`, `sortable-item` and `sortable-item-handle`.
- An item and its handle write `data-dragging` while held and `data-disabled` when locked.
- A held item dims, and so does a locked one.
- The handle shows a `grab` cursor, and `grabbing` while held. The overlay shows `grabbing` unless you pass `flatCursor`.

## Accessibility

- **The list can be reordered from the keyboard.** Focus a handle, press Space or Enter to pick the item up, move it with the arrow keys, and press Space or Enter again to drop it. Escape cancels.
- **Each step is announced.** Sortable tells screen readers when an item is picked up, moved, dropped or cancelled, with its position in the list. Pass `accessibility` to replace the announcements.
- **The handle is a button.** It points at its item with `aria-controls`.
- **An icon-only handle needs a name.** Give it an `aria-label`, such as `Reorder ${item.title}`.

## Gotchas

- An array of objects with no `getItemValue` throws.
- A `SortableItem` with an empty string as its `value` throws.
- A `SortableItem` outside `SortableContent` or `SortableOverlay` throws. So does a `SortableContent` or `SortableOverlay` outside `Sortable`, and a `SortableItemHandle` outside a `SortableItem`.
- `SortableOverlay` renders nothing between drags.
- `SortableOverlay` renders into `document.body`, or into `container`, not inside the list.
