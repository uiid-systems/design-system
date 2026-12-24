# Tabs

> A row of tabs that switches between panels of content, one panel showing at a time. An indicator slides to the active tab.

```tsx
import { Tabs } from "@uiid/design-system";

<Tabs
  items={[
    { label: "Overview", value: "overview", content: <Overview /> },
    { label: "Activity", value: "activity", content: <Activity /> },
  ]}
/>;
```

`Tabs` is also exported from `@uiid/navigation`. It is built on [Base UI Tabs](https://base-ui.com/react/components/tabs).

## Examples

### Basic

Pass `items`, one per tab. Each item has a `label` for the tab, a unique `value` and `content` for its panel. The first item's tab is active until another is chosen.

```tsx
export const Default = () => <Tabs items={ITEMS} />;
```

### Starting on another tab

`defaultValue` is the value of the tab that is active on mount. Pass `defaultValue={null}` to start with no active tab.

```tsx
export const DefaultValue = () => (
  <Tabs items={ITEMS} defaultValue="activity" />
);
```

### Controlled

`value` and `onValueChange` hold the active tab in your own state.

```tsx
export const Controlled = () => {
  const [tab, setTab] = useState("overview");

  return (
    <Stack gap={3} w="full">
      <Tabs items={ITEMS} value={tab} onValueChange={setTab} />
      <Text size={-1} emphasis="muted">
        Active tab: {tab}
      </Text>
    </Stack>
  );
};
```

### Sizes

`size` is `xsmall`, `small`, `medium` (the default) or `large`. It sets the tab height and padding. These are the same steps the form controls use, so a tab list lines up with an input of the same size.

```tsx
export const Sizes = () => (
  <Stack gap={6} w="full">
    {(["xsmall", "small", "medium", "large"] as const).map((size) => (
      <Tabs key={size} items={ITEMS} size={size} />
    ))}
  </Stack>
);
```

### Ghost

The default tab list has a background and a border. `variant="ghost"` drops both.

```tsx
export const Ghost = () => <Tabs items={ITEMS} variant="ghost" />;
```

### Full width

The list keeps the width of its tabs. `ListProps={{ w: "full" }}` stretches it across the root.

```tsx
export const FullWidth = () => <Tabs items={ITEMS} ListProps={{ w: "full" }} />;
```

### Keep panels mounted

`keepMounted` leaves inactive panels in the DOM, hidden, instead of unmounting them. Their state survives switching tabs.

```tsx
export const KeepMounted = () => <Tabs items={ITEMS} keepMounted />;
```

### Composed from parts

Build the tabs from their parts when a tab or panel needs more than the item shape, such as a disabled tab or layout props on one panel. See [Composition](#composition).

```tsx
export const Composed = () => (
  <TabsRoot defaultValue="files" gap={4} w="full">
    <TabsList>
      <TabsTab value="files">Files</TabsTab>
      <TabsTab value="history">History</TabsTab>
      <TabsTab value="archived" disabled>
        Archived
      </TabsTab>
      <TabsIndicator />
    </TabsList>
    <TabsPanel value="files" gap={2} ax="start">
      <Text weight="bold">12 files</Text>
      <Text emphasis="muted">Last uploaded this morning.</Text>
    </TabsPanel>
    <TabsPanel value="history" ax="start">
      <Text>No changes this week.</Text>
    </TabsPanel>
    <TabsPanel value="archived" ax="start">
      <Text>Nothing archived.</Text>
    </TabsPanel>
  </TabsRoot>
);
```

## Props

| Prop             | Type                                         | Default            | Description                                                                |
| ---------------- | -------------------------------------------- | ------------------ | -------------------------------------------------------------------------- |
| `items`          | `TabsItemData[]`                             | required           | The tabs and their panels, in order.                                       |
| `defaultValue`   | `string \| null`                             | first item's value | The tab that is active on mount. `null` means no active tab.               |
| `value`          | `string \| null`                             | none               | The active tab, when you control it.                                       |
| `onValueChange`  | `(value, eventDetails) => void`              | none               | Called when the active tab changes.                                        |
| `size`           | `"xsmall" \| "small" \| "medium" \| "large"` | `"medium"`         | Tab height and padding, matching the form controls.                        |
| `variant`        | `"ghost"`                                    | filled             | `ghost` drops the list's background and border.                            |
| `keepMounted`    | `boolean`                                    | `false`            | Keeps inactive panels in the DOM.                                          |
| `RootProps`      | `TabsRootProps`                              | none               | Props for the root.                                                        |
| `ListProps`      | `TabsListProps`                              | none               | Props for the tab list, without `size`, `variant` and `children`.          |
| `TabProps`       | `TabsTabProps`                               | none               | Props for every tab, without `value` and `children`, which each item sets. |
| `IndicatorProps` | `TabsIndicatorProps`                         | none               | Props for the indicator.                                                   |
| `PanelProps`     | `TabsPanelProps`                             | none               | Props for every panel, without `value`, `keepMounted` and `children`.      |
| `ContainerProps` | `LayerProps`                                 | none               | Props for the `Layer` that wraps the panels.                               |

`Tabs` takes no other props. Anything else goes through a slot prop to the part it belongs to. When a top-level prop and `RootProps` set the same key, the top-level prop wins.

### TabsItemData

| Prop      | Type        | Default  | Description                      |
| --------- | ----------- | -------- | -------------------------------- |
| `label`   | `string`    | required | The tab's label.                 |
| `value`   | `string`    | required | A unique identifier for the tab. |
| `content` | `ReactNode` | required | The content of the tab's panel.  |

## Composition

The parts are exported for building tabs by hand. `size` and `variant` go on `TabsList`. Put `TabsIndicator` inside the list, after the tabs.

```tsx
import {
  TabsRoot,
  TabsList,
  TabsTab,
  TabsIndicator,
  TabsPanel,
} from "@uiid/design-system";

<TabsRoot defaultValue="tab-1">
  <TabsList size="small">
    <TabsTab value="tab-1">Tab 1</TabsTab>
    <TabsTab value="tab-2">Tab 2</TabsTab>
    <TabsIndicator />
  </TabsList>
  <TabsPanel value="tab-1">Content 1</TabsPanel>
  <TabsPanel value="tab-2">Content 2</TabsPanel>
</TabsRoot>;
```

| Part            | Data slot        | What it is for                                                    |
| --------------- | ---------------- | ----------------------------------------------------------------- |
| `TabsRoot`      | `tabs-root`      | The container and state. A `Stack`.                               |
| `TabsList`      | `tabs-list`      | The row of tabs. A `Group`. Takes `size` and `variant`.           |
| `TabsTab`       | `tabs-tab`       | One tab button. Takes `value`.                                    |
| `TabsIndicator` | `tabs-indicator` | The animated marker behind the active tab.                        |
| `TabsPanel`     | `tabs-panel`     | One panel of content. A `Stack`. Takes `value` and `keepMounted`. |

`Tabs` also wraps its panels in a `Layer` with the data slot `tabs-container`. A composed tree has no such wrapper unless you add one.

```
┌─ TabsRoot (Stack) ─────────────────────┐
│ ┌─ TabsList (Group) ─────────────────┐ │
│ │ [Tab 1] [Tab 2] [Tab 3]            │ │
│ │ ════════ (TabsIndicator)           │ │
│ └────────────────────────────────────┘ │
│ ┌─ Layer (tabs-container) ───────────┐ │
│ │ ┌─ TabsPanel (Stack) ────────────┐ │ │
│ │ │ Panel content renders here     │ │ │
│ │ └────────────────────────────────┘ │ │
│ └────────────────────────────────────┘ │
└────────────────────────────────────────┘
```

## Layout

`TabsRoot` and `TabsPanel` render a `Stack`, and `TabsList` renders a `Group`. `RootProps`, `PanelProps` and `ListProps` take their layout props (`gap`, `p`, `ax`, `ay`, `w` and so on) alongside Base UI's. Pass any of them to change the defaults below.

- **The list keeps its content width.** It spaces its tabs with `gap={4}` and centres them on the cross axis with `ay="center"`. `ListProps={{ w: "full" }}` stretches it.
- **Each panel fills the width.** Its defaults are `w="full"` and `ay="center"`, so it stretches its content across the panel and centres it vertically. Release the width with `PanelProps={{ w: null }}`.

## Styling

The indicator slides between tabs by animating its `left` and `width`. The tab height and padding come from the `size` tier, which reads the form-control size tokens (`--forms-size-{xs,sm,md,lg}-height` and `-padding-x`). The component tokens are:

| Token                      | Default  | Description                                                              |
| -------------------------- | -------- | ------------------------------------------------------------------------ |
| `--tabs-tab-height`        | `2.5rem` | Tab list height. Each `size` tier sets it from the matching forms token. |
| `--tabs-tab-padding-x`     | none     | Inline padding of each tab. Set by the `size` tier.                      |
| `--tabs-panel-translate-y` | `2%`     | The vertical offset a hidden panel slides from.                          |

`tabs-list` carries `data-size`, and `data-variant="ghost"` for the ghost surface.

## Accessibility

- **Arrow keys, Home and End move between tabs.** Base UI handles the keyboard navigation.
- **ARIA attributes are applied for you.** Base UI sets the tab, tab list and panel roles and wires each tab to its panel, so a screen reader announces them.
- **A panel is not a tab stop.** Each panel has `tabIndex={-1}`, where Base UI's default is `0`. Tab moves from the active tab to the first focusable element inside the panel, and skips a panel that has none.

## Gotchas

- `defaultValue` falls back to the first item's value only when it is `undefined`. A `RootProps.defaultValue` counts before that fallback. There is no default when `items` is empty.
- The default is read once, on mount. When `items` starts empty and loads later, the first tab is selected and `onValueChange` fires once with the reason `"initial"`.
- `size` and `variant` cannot go through `ListProps`, and `keepMounted` cannot go through `PanelProps`. Set them on `Tabs`.
- A `render` of your own on a part replaces the primitive, so layout props passed beside it reach your element as plain attributes. `<TabsRoot render={<section />} gap={4}>` renders `<section gap="4">`.
