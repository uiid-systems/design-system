# Status

> A small dot that signals a state, with an optional label beside it. It is small enough to sit inside a sentence or a button.

```tsx
import { Status } from "@uiid/design-system";

<Status color="green">Online</Status>;
```

`Status` is also exported from `@uiid/indicators`. Use it to show that something is online, busy, failing or idle. For a labelled pill instead of a dot, use [`Badge`](/indicators/badge.md).

## Examples

### With a label

Children are the label. They render as `Text` on step `0` beside the dot.

```tsx
export const Default = () => <Status color="green">Online</Status>;
```

### Dot only

Without children the dot is color alone, which a screen reader cannot see. Give it a name with `aria-label`, and a `role` so the name is announced.

```tsx
export const DotOnly = () => (
  <Status role="img" aria-label="Online" color="green" />
);
```

### Colors

`color` takes a palette hue and colors the dot.

```tsx
export const Colors = () => (
  <Group gap={4} wrap>
    {PALETTE_HUES.map((color) => (
      <Status key={color} color={color}>
        {color}
      </Status>
    ))}
  </Group>
);
```

### Sizes

`size` is `small` or `medium` (the default). Only the dot changes size, and the label keeps its size. `small` suits a dot on the corner of a 16px icon.

```tsx
export const Sizes = () => (
  <Group gap={4} ay="center">
    <Status color="green" size="small">
      Small
    </Status>
    <Status color="green" size="medium">
      Medium
    </Status>
  </Group>
);
```

### Pulse

`pulse` draws attention to a live state. The dot fades and shrinks in a loop, and holds still when the user prefers reduced motion.

```tsx
export const Pulse = () => (
  <Status color="red" pulse>
    Recording
  </Status>
);
```

### Inverted

An uncolored dot uses the foreground shade. `inverted` swaps it to the background shade, for a dot on a filled surface.

```tsx
export const Inverted = () => (
  <Stack gap={2}>
    <Status>Idle</Status>
    <Status inverted>Idle, inverted</Status>
  </Stack>
);
```

### Inside a sentence

The root is a `<span>`, so a Status is valid inside a paragraph or a button.

```tsx
export const InText = () => (
  <Text render={<p />}>
    The build server is <Status color="green">online</Status> and taking jobs.
  </Text>
);
```

## Props

| Prop       | Type                                        | Default    | Description                                     |
| ---------- | ------------------------------------------- | ---------- | ----------------------------------------------- |
| `color`    | `PaletteColor`, such as `"red"` or `"blue"` | none       | The palette hue for the dot.                    |
| `size`     | `"small" \| "medium"`                       | `"medium"` | The size of the dot.                            |
| `pulse`    | `boolean`                                   | `false`    | Fades and shrinks the dot in a loop.            |
| `inverted` | `boolean`                                   | `false`    | Swaps an uncolored dot to the background shade. |

`color`, `size`, `pulse` and `inverted` style the dot only. Every other prop, including `className` and `ref`, goes to the root. The root is a `<span>` rendered by [`Group`](/layout/group.md), so it takes layout props such as `gap`, `p` and `ay`. It defaults to `gap={2}` and `ay="center"`.

## Styling

- The dot's size comes from the `--status-size-sm` (0.375rem) and `--status-size-md` (0.5rem) tokens.

## Accessibility

- **A dot with no label needs a name.** Color alone says nothing to a screen reader. Pass `aria-label`, and a `role` so the label is announced: `<Status role="img" aria-label="Online" color="green" />`.
- **`pulse` respects `prefers-reduced-motion`.** With reduced motion the dot holds still at full opacity.
