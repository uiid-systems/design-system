# SwitchRender

> Picks one of two wrapper elements from a boolean and renders its children inside the one it picks.

```tsx
import { Group, Stack, SwitchRender } from "@uiid/design-system";

<SwitchRender
  condition={isHorizontal}
  render={{ true: <Group gap={2} />, false: <Stack gap={2} /> }}
>
  {items}
</SwitchRender>;
```

`SwitchRender` is also exported from `@uiid/layout`. Use it to switch the container at runtime without writing the same children twice in a ternary, for example `Stack` or `Group`, `<button>` or `<a>`, or a mobile or desktop layout. To wrap or not wrap in a single element, use [`ConditionalRender`](/layout/conditional-render.md).

## Examples

### Condition is true

When `condition` is true, the children render inside the `render.true` element.

```tsx
export const TrueBranch = () => (
  <SwitchRender
    condition={true}
    render={{
      true: (
        <Box b={1} p={2} style={{ backgroundColor: "rgba(0, 200, 0, 0.12)" }} />
      ),
      false: (
        <Box
          b={1}
          p={2}
          style={{ backgroundColor: "rgba(220, 50, 50, 0.12)" }}
        />
      ),
    }}
  >
    Wrapped in the green-tinted Box (condition is true)
  </SwitchRender>
);
```

### Condition is false

When `condition` is false, the children render inside the `render.false` element.

```tsx
export const FalseBranch = () => (
  <SwitchRender
    condition={false}
    render={{
      true: (
        <Box b={1} p={2} style={{ backgroundColor: "rgba(0, 200, 0, 0.12)" }} />
      ),
      false: (
        <Box
          b={1}
          p={2}
          style={{ backgroundColor: "rgba(220, 50, 50, 0.12)" }}
        />
      ),
    }}
  >
    Wrapped in the red-tinted Box (condition is false)
  </SwitchRender>
);

const renderItems = () => (
  <>
    <ExampleBox bg="tomato" />
    <ExampleBox bg="gold" />
    <ExampleBox bg="dodgerblue" />
  </>
);
```

### Switching orientation

The same children laid out in a `Group` or a `Stack`. [`Separator`](/layout/separator.md) uses this internally to switch between a horizontal and a vertical layout without duplicating its children.

```tsx
export const Orientation = () => (
  <Stack gap={4}>
    <SwitchRender
      condition={true}
      render={{
        true: <Group gap={2} />,
        false: <Stack gap={2} />,
      }}
    >
      {renderItems()}
    </SwitchRender>
    <SwitchRender
      condition={false}
      render={{
        true: <Group gap={2} />,
        false: <Stack gap={2} />,
      }}
    >
      {renderItems()}
    </SwitchRender>
  </Stack>
);
```

## Props

| Prop        | Type                                          | Default  | Description                                           |
| ----------- | --------------------------------------------- | -------- | ----------------------------------------------------- |
| `condition` | `boolean`                                     | required | Selects which wrapper element is used.                |
| `render`    | `{ true: ReactElement; false: ReactElement }` | required | The wrapper elements for the true and false branches. |
| `children`  | `ReactNode`                                   | none     | The content rendered inside the chosen wrapper.       |

Every other prop goes to the chosen wrapper element.

## Gotchas

- Props you pass to SwitchRender merge with the chosen wrapper's own. `className` is joined, `style` is merged, and an event handler on both runs both, SwitchRender's first. Any other prop on SwitchRender replaces the wrapper's.
- If you pass no children, the chosen wrapper keeps its own children.
