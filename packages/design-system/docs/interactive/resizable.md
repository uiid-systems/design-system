# Resizable

> Panels laid out in a row or a column, with handles between them that the user drags to share out the space.

```tsx
import {
  Resizable,
  ResizableHandle,
  ResizablePanel,
} from "@uiid/design-system";

<Resizable>
  <ResizablePanel defaultSize="30%">Sidebar</ResizablePanel>
  <ResizableHandle />
  <ResizablePanel>Content</ResizablePanel>
</Resizable>;
```

`Resizable`, `ResizablePanel` and `ResizableHandle` are also exported from `@uiid/interactive`. The group fills its parent, so give the parent a size.

## Examples

### Basic

Put a `ResizableHandle` between each pair of `ResizablePanel`s. `defaultSize` is the size a panel starts at. Panels sit in a row by default, so the user can widen a sidebar.

```tsx
export const Default = () => (
  <Frame>
    <Resizable orientation="horizontal">
      <ResizablePanel defaultSize="50%">
        <Pane>One</Pane>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize="50%">
        <Pane>Two</Pane>
      </ResizablePanel>
    </Resizable>
  </Frame>
);
```

### Vertical

`orientation="vertical"` stacks the panels in a column, such as an editor above a terminal.

```tsx
export const Vertical = () => (
  <Frame>
    <Resizable orientation="vertical">
      <ResizablePanel defaultSize="30%">
        <Pane>Header</Pane>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize="70%">
        <Pane>Content</Pane>
      </ResizablePanel>
    </Resizable>
  </Frame>
);
```

### Size limits

`minSize` and `maxSize` bound how far a panel can be dragged. A number is pixels, and a string without a unit is a percentage of the group (`"25%"`, or `"25"`). A panel without a `defaultSize` takes an even share of what is left.

```tsx
export const Constraints = () => (
  <Frame>
    <Resizable orientation="horizontal">
      <ResizablePanel defaultSize="25%" minSize="15%" maxSize="40%">
        <Pane>Sidebar</Pane>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel>
        <Pane>Content</Pane>
      </ResizablePanel>
    </Resizable>
  </Frame>
);
```

### Nested

Put one group inside another group's panel for a split in both directions.

```tsx
export const Nested = () => (
  <Frame>
    <Resizable orientation="horizontal">
      <ResizablePanel defaultSize="30%">
        <Pane>Sidebar</Pane>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel>
        <Resizable orientation="vertical">
          <ResizablePanel defaultSize="60%">
            <Pane>Editor</Pane>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel>
            <Pane>Terminal</Pane>
          </ResizablePanel>
        </Resizable>
      </ResizablePanel>
    </Resizable>
  </Frame>
);
```

### Without the grip

A handle renders a grip by default. `withHandle={false}` drops the grip and leaves the line. Children on the handle replace the grip.

```tsx
export const WithoutGrip = () => (
  <Frame>
    <Resizable orientation="horizontal">
      <ResizablePanel>
        <Pane>One</Pane>
      </ResizablePanel>
      <ResizableHandle withHandle={false} />
      <ResizablePanel>
        <Pane>Two</Pane>
      </ResizablePanel>
    </Resizable>
  </Frame>
);
```

### Disabled

`disabled` on a handle stops it dragging and takes it out of the tab order. A disabled handle stops only itself. A panel that must not resize at all, directly or through a neighbor, needs `disabled` too.

```tsx
export const Disabled = () => (
  <Frame>
    <Resizable orientation="horizontal">
      <ResizablePanel defaultSize="40%" disabled>
        <Pane>Locked</Pane>
      </ResizablePanel>
      <ResizableHandle disabled />
      <ResizablePanel>
        <Pane>Content</Pane>
      </ResizablePanel>
    </Resizable>
  </Frame>
);
```

### Reading the sizes

`onLayoutChanged` reports each panel's share, keyed by its `id`, after the layout changes. During a drag it waits until the pointer is released.

```tsx
export const Layout = () => {
  const [layout, setLayout] = useState<Record<string, number>>({});

  return (
    <Stack gap={2} w="full">
      <Frame>
        <Resizable orientation="horizontal" onLayoutChanged={setLayout}>
          <ResizablePanel id="left" defaultSize="50%">
            <Pane>Left</Pane>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel id="right" defaultSize="50%">
            <Pane>Right</Pane>
          </ResizablePanel>
        </Resizable>
      </Frame>
      <Text emphasis="muted" size={-1}>
        {Object.entries(layout)
          .map(([id, size]) => `${id} ${Math.round(size)}%`)
          .join(" · ") || "Drag the handle"}
      </Text>
    </Stack>
  );
};
```

## Props

### Resizable props

| Prop          | Type                         | Default        | Description                                        |
| ------------- | ---------------------------- | -------------- | -------------------------------------------------- |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | The direction the panels are laid out in.          |
| `children`    | `ReactNode`                  | none           | Required. The panels and the handles between them. |

### ResizablePanel

`ResizablePanel` adds no props of its own. These come from react-resizable-panels and are the ones you will use most:

| Prop          | Type               | Default    | Description                                                     |
| ------------- | ------------------ | ---------- | --------------------------------------------------------------- |
| `id`          | `string \| number` | generated  | The key for this panel in the layout `onLayoutChanged` reports. |
| `defaultSize` | `number \| string` | even share | The size the panel starts at.                                   |
| `minSize`     | `number \| string` | `"0%"`     | The smallest size the panel can be dragged to.                  |
| `maxSize`     | `number \| string` | `"100%"`   | The largest size the panel can be dragged to.                   |
| `collapsible` | `boolean`          | `false`    | Folds the panel away once it is dragged below its `minSize`.    |
| `disabled`    | `boolean`          | `false`    | Stops the panel resizing, directly or through a neighbor.       |

### ResizableHandle

| Prop         | Type        | Default | Description                                                                               |
| ------------ | ----------- | ------- | ----------------------------------------------------------------------------------------- |
| `withHandle` | `boolean`   | `true`  | Shows the grip. `false` leaves a bare line.                                               |
| `children`   | `ReactNode` | none    | Replaces the grip.                                                                        |
| `disabled`   | `boolean`   | `false` | Stops the handle dragging and takes it out of the tab order. From react-resizable-panels. |

`Resizable`, `ResizablePanel` and `ResizableHandle` wrap react-resizable-panels' [`Group`, `Panel` and `Separator`](https://github.com/bvaughn/react-resizable-panels). Every other prop goes to that part unchanged, `orientation` and `onLayoutChanged` included.

## Accessibility

- **Handles are focusable separators.** The arrow keys move a focused handle.
- **A handle has no name of its own.** Give each `ResizableHandle` an `aria-label`, such as "Resize sidebar", so a screen reader says what it resizes.
- **A disabled handle leaves the tab order.** It can't be focused or dragged.

## Gotchas

- The group's `width` and `height` are `100%`. In a parent with no size, the group has no size either.
- Each panel scrolls its own overflow.
- Sizes follow react-resizable-panels. A string with no unit is a percentage, so `"25"` is 25 percent and `25` is 25 pixels.
- `onLayoutChanged` fires once a drag ends, not while the handle is moving. It also fires for changes that are not drags, such as the first mount. Its second argument has `isUserInteraction`, which is `false` for those, so check it before you save a layout.
