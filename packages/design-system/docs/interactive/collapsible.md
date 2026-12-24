# Collapsible

> A panel that opens and closes under a trigger. The trigger can be a string or any element, and the children fill the panel.

```tsx
import { Button, Collapsible } from "@uiid/design-system";

<Collapsible trigger={<Button>Show details</Button>}>
  Ships in two working days.
</Collapsible>;
```

`Collapsible` is also exported from `@uiid/interactive`. It is one independent panel, for tucking secondary content such as details, advanced settings or a long description behind a single toggle. [`Accordion`](../navigation/accordion.md) is a set of panels with headings, and by default opens one at a time. For a card whose body folds away, use [`CollapsibleCard`](../cards/collapsible-card.md).

## Examples

### Basic

Pass the `trigger` and put the panel's content in `children`. Leave `open` unset and the collapsible runs itself from the trigger. The panel animates its height open and closed.

```tsx
export const Default = () => (
  <Collapsible trigger={<Button>Show details</Button>}>
    <Text>{BODY}</Text>
  </Collapsible>
);
```

### Triggers

A string trigger renders as a focusable `<span role="button">`. An element becomes the trigger itself, so a `Button` keeps its native button semantics. A function receives the open state and returns the trigger's content. A component that doesn't render a `<button>`, such as a static `Text`, needs `TriggerProps={{ nativeButton: false }}`.

```tsx
export const Triggers = () => (
  <Stack gap={4} ax="start">
    <Collapsible trigger="String trigger">
      <Text>{BODY}</Text>
    </Collapsible>
    <Collapsible trigger={<Button>Button trigger</Button>}>
      <Text>{BODY}</Text>
    </Collapsible>
    <Collapsible
      trigger={({ open }) => (
        <Text weight="bold">{open ? "Hide" : "Show"} function trigger</Text>
      )}
    >
      <Text>{BODY}</Text>
    </Collapsible>
    <Collapsible
      trigger={<Text weight="bold">Text trigger</Text>}
      TriggerProps={{ nativeButton: false }}
    >
      <Text>{BODY}</Text>
    </Collapsible>
  </Stack>
);
```

### Layout

The root and the panel each render a [`Stack`](../layout/stack.md). `RootProps` and `PanelProps` take its layout props, such as `gap`, `p`, `ax`, `ay`, `w` and `b`, alongside Base UI's.

```tsx
export const Layout = () => (
  <Collapsible
    trigger={<Button>Show details</Button>}
    RootProps={{ gap: 2, ax: "start" }}
    PanelProps={{ gap: 2, p: 4, b: 1 }}
  >
    <Text weight="bold">Shipping</Text>
    <Text emphasis="muted">{BODY}</Text>
  </Collapsible>
);
```

### Controlled

Pass `open` and `onOpenChange` to drive the state yourself. `defaultOpen` starts an uncontrolled collapsible open.

```tsx
export const Controlled = () => {
  const [open, setOpen] = useState(false);

  return (
    <Stack gap={2} ax="start">
      <Text emphasis="muted">{open ? "Open" : "Closed"}</Text>
      <Collapsible
        trigger={<Button>Toggle</Button>}
        open={open}
        onOpenChange={setOpen}
      >
        <Text>{BODY}</Text>
      </Collapsible>
    </Stack>
  );
};
```

### Horizontal

A panel opens downward by default. `orientation="horizontal"` on `CollapsiblePanel`, or through `PanelProps`, animates its width instead, for a small panel that opens sideways. Give the content a width of its own. The panel opens to it.

```tsx
export const Horizontal = () => {
  const [open, setOpen] = useState(true);

  return (
    <Stack gap={2} ax="start">
      <Button onClick={() => setOpen((value) => !value)}>Toggle panel</Button>
      <Group gap={4} ay="start">
        <CollapsibleRoot open={open}>
          <CollapsiblePanel
            orientation="horizontal"
            instant={false}
            keepMounted
          >
            <Stack w={240} p={4} b={1}>
              <Text weight="bold">Shipping</Text>
              <Text emphasis="muted">{BODY}</Text>
            </Stack>
          </CollapsiblePanel>
        </CollapsibleRoot>
        <Text>The content beside it takes the space it gives up.</Text>
      </Group>
    </Stack>
  );
};
```

### Composed from parts

`CollapsibleRoot`, `CollapsibleTrigger` and `CollapsiblePanel` are exported for layouts the single component can't express. A bare `CollapsiblePanel` is instant, so pass `instant={false}` to animate it.

```tsx
export const Composed = () => (
  <CollapsibleRoot gap={2} ax="start">
    <CollapsibleTrigger>
      <Button>Composed trigger</Button>
    </CollapsibleTrigger>
    <CollapsiblePanel instant={false} gap={2}>
      <Text>{BODY}</Text>
    </CollapsiblePanel>
  </CollapsibleRoot>
);
```

## Props

| Prop           | Type                                                         | Default | Description                                                        |
| -------------- | ------------------------------------------------------------ | ------- | ------------------------------------------------------------------ |
| `trigger`      | `ReactNode \| ((state) => ReactNode)`                        | none    | Required. A string, an element, or a function of the open state.   |
| `children`     | `ReactNode`                                                  | none    | The panel's content.                                               |
| `open`         | `boolean`                                                    | none    | The controlled open state.                                         |
| `defaultOpen`  | `boolean`                                                    | `false` | Starts open when uncontrolled.                                     |
| `onOpenChange` | `(open, eventDetails) => void`                               | none    | Called when the panel opens or closes.                             |
| `disabled`     | `boolean`                                                    | `false` | Ignores user interaction.                                          |
| `keepMounted`  | `boolean`                                                    | `false` | Hides the closed panel instead of unmounting it.                   |
| `instant`      | `boolean`                                                    | `false` | Switches the open and close animation off.                         |
| `RootProps`    | `CollapsibleRootProps` without the state props, `children`   | none    | Props for the root. Takes Stack's layout props.                    |
| `TriggerProps` | `CollapsibleTriggerProps` without `children`                 | none    | Props for the trigger, such as `render` and `nativeButton`.        |
| `PanelProps`   | `CollapsiblePanelProps` without the props set on Collapsible | none    | Props for the panel. Takes Stack's layout props and `orientation`. |

Collapsible wraps Base UI's [Collapsible](https://base-ui.com/react/components/collapsible) and takes its props unchanged. Every Base UI prop not listed above goes through `RootProps`, `TriggerProps` or `PanelProps` to that part.

### CollapsiblePanel

| Prop          | Type                         | Default      | Description                                                                       |
| ------------- | ---------------------------- | ------------ | --------------------------------------------------------------------------------- |
| `orientation` | `"vertical" \| "horizontal"` | `"vertical"` | The axis the panel opens along. `vertical` animates height, `horizontal` width.   |
| `instant`     | `boolean`                    | `true`       | No animation. The default is `true` on a bare panel and `false` on `Collapsible`. |

`CollapsibleRoot` and `CollapsibleTrigger` add no props of their own. The three parts take the same props as `RootProps`, `TriggerProps` and `PanelProps`.

## Composition

### String, element and function triggers

A string trigger renders as a focusable `<span role="button">`.

An element becomes the trigger itself. A `<button>` or `Button` keeps its native button semantics. Any other tag, such as `<span>` or `<div>`, gets `role="button"` and keyboard handling from Base UI.

Pass a function to follow the open state. It receives Base UI's trigger state (`open`, `disabled`, `transitionStatus`), the same object its `className` and `render` functions get. Its result is content: Collapsible renders it inside its own focusable trigger, the way it wraps a string, and re-renders it as the state changes.

```tsx
<Collapsible
  trigger={({ open }) => <Text>{open ? "Hide" : "Show"} details</Text>}
>
  …
</Collapsible>
```

A `render` of your own, through `TriggerProps`, replaces the trigger element as it does in Base UI. The trigger renders inside it, and `nativeButton` is yours to set.

### Panel layout

The panel aligns its content to the end (`ay="end"`) by default. Pass `ay` to change it.

A horizontal panel pins its content to its trailing edge (`ax="end"`), so the content slides out and does not reflow as the panel narrows.

```tsx
<CollapsibleRoot open={open}>
  <CollapsiblePanel orientation="horizontal" instant={false} keepMounted>
    <Stack w={240}>…</Stack>
  </CollapsiblePanel>
</CollapsibleRoot>
```

## Accessibility

- **The trigger is always a button.** A string, a function result and any non-button element get `role="button"` and respond to Enter and Space.
- **Tell it when a component is not a button.** A component element can't be inspected before it renders, so it is taken to be a button. Without `nativeButton={false}` on one that isn't, Base UI warns, and the trigger is neither announced as a button nor toggled by Enter and Space.
- **Motion respects the user's setting.** Under reduced motion the panel snaps open and shut.

## Gotchas

### Slot props

- The state props are set only on the component, so each slot leaves out the keys it owns. Passing one through a slot is a type error.
- `RootProps` takes no `open`, `defaultOpen`, `onOpenChange`, `disabled` or `children`.
- `PanelProps` takes no `instant`, `keepMounted` or `children`.
- `TriggerProps` takes no `children`, since the content is `trigger`.

### Function triggers

- A function trigger is a button whatever it returns, because Collapsible owns that element. Don't return a `Button` from one. That nests a button inside a button.
- For a `Button` whose label follows the state, control `open` and set the label yourself.
- With your own `TriggerProps.render`, `trigger` is that element's content, as in Base UI. Pass a node, not a function.

### Component triggers

- Pass `nativeButton={false}` for a component that doesn't render a `<button>`, such as a static `Text`:

  ```tsx
  <Collapsible
    trigger={<Text>Details</Text>}
    TriggerProps={{ nativeButton: false }}
  >
    …
  </Collapsible>
  ```

### Horizontal panels

- Animating width lays out the panel and its siblings on every frame. Slide something as large as an app sidebar with a transform instead.
- Give a horizontal panel's content a width of its own. The panel opens to that width.
