# Button

> A button that triggers an action. It is filled by default, and has quieter variants, palette colors, icon-only shapes, a loading state and a built-in tooltip.

```tsx
import { Button } from "@uiid/design-system";

<Button onClick={save}>Save changes</Button>;
```

`Button` is also exported from `@uiid/buttons`. For a button that stays pressed, use [`ToggleButton`](/buttons/toggle-button.md).

## Examples

### Variants

The default button is filled, for the main action. `subtle` is a low-contrast fill for secondary actions, and `ghost` has no fill until it is hovered.

```tsx
export const Variants = () => (
  <Group gap={2}>
    <Button>Default</Button>
    <Button variant="subtle">Subtle</Button>
    <Button variant="ghost">Ghost</Button>
  </Group>
);
```

### Colors

`color` takes a palette hue. That one hue sets the background, text, border and hover color together, in all three variants.

```tsx
export const Colors = () => (
  <Stack gap={3}>
    <Group gap={2}>
      {COLORS.map((color) => (
        <Button key={color} color={color}>
          {color}
        </Button>
      ))}
    </Group>
    <Group gap={2}>
      {COLORS.map((color) => (
        <Button key={color} color={color} variant="subtle">
          {color}
        </Button>
      ))}
    </Group>
    <Group gap={2}>
      {COLORS.map((color) => (
        <Button key={color} color={color} variant="ghost">
          {color}
        </Button>
      ))}
    </Group>
  </Stack>
);
```

### Sizes

`size` is `xsmall`, `small`, `medium` (the default) or `large`. These are the same steps the form controls use, so a button lines up with an input of the same size. Icons scale with the button.

```tsx
export const Sizes = () => (
  <Stack gap={2}>
    <Group gap={2} ay="center">
      <Button size="xsmall">
        <GlobeIcon />
        xsmall
      </Button>
      <Button size="small">
        <GlobeIcon />
        small
      </Button>
      <Button size="medium">
        <GlobeIcon />
        medium
      </Button>
      <Button size="large">
        <GlobeIcon />
        large
      </Button>
    </Group>
    <Group gap={2} ay="center">
      <Button size="xsmall" shape="square" aria-label="Globe, xsmall">
        <GlobeIcon />
      </Button>
      <Button size="small" shape="square" aria-label="Globe, small">
        <GlobeIcon />
      </Button>
      <Button size="medium" shape="square" aria-label="Globe, medium">
        <GlobeIcon />
      </Button>
      <Button size="large" shape="square" aria-label="Globe, large">
        <GlobeIcon />
      </Button>
    </Group>
  </Stack>
);
```

### Shapes

`square` and `circle` are 1:1 with no padding, for a button that holds only an icon. `pill` rounds the ends of a normal button.

```tsx
export const Shapes = () => (
  <Group gap={2}>
    <Button shape="square">
      <GlobeIcon />
    </Button>
    <Button shape="circle">
      <GlobeIcon />
    </Button>
    <Button shape="pill">
      <GlobeIcon />
      Pill
    </Button>
  </Group>
);
```

### With an icon

Put an icon before or after the label as a child. An icon-only button needs an accessible name: pass `aria-label`, or a string `tooltip`.

```tsx
export const WithIcon = () => (
  <Group gap={2}>
    <Button>
      <GlobeIcon />
      Travel the world
    </Button>
    <Button variant="subtle">
      Read more
      <ExternalLinkIcon />
    </Button>
    <Button shape="square" aria-label="Globe">
      <GlobeIcon />
    </Button>
  </Group>
);
```

### Tooltip

`tooltip` wraps the button in a tooltip, so you don't compose one yourself. It opens after 300ms.

```tsx
export const WithTooltip = () => (
  <Button tooltip="Opens in a new tab">
    <GlobeIcon />
    Hover me
  </Button>
);
```

### Loading

`loading` shows a spinner in place of the label, and the button keeps its width. It does not disable the button: clicks still fire, so guard the handler or pass `disabled` as well.

```tsx
export const Loading = () => (
  <Group gap={2}>
    <Button loading>Submitting</Button>
    <Button loading variant="subtle">
      Subtle
    </Button>
    <Button loading shape="square" aria-label="Loading" />
  </Group>
);
```

### Disabled

A disabled button stays in the tab order, so a keyboard user can still reach it and read its `tooltip`. Use the tooltip to say why the action is unavailable.

```tsx
export const DisabledWithReason = () => (
  <Group gap={2}>
    <Button variant="subtle">Save draft</Button>
    <Button tooltip="Add a customer before publishing" disabled>
      Publish
    </Button>
  </Group>
);
```

### Full width

`w="full"` stretches the button to its container. A number sets a width in px.

```tsx
export const Fullwidth = () => (
  <Stack gap={2} ax="start" w="full">
    <Button w="full" color="green">
      Fullwidth
    </Button>
    <Button color="red">Not full width</Button>
  </Stack>
);
```

### As a link

Pass a link to `render` and the button's styles go on that element. Anything with an `href` stays a link: it keeps its `href`, `target` and `rel`, and screen readers announce it as a link.

```tsx
export const Polymorphic = () => (
  <Button
    render={<a href="https://example.com" target="_blank" rel="noopener" />}
    tooltip={
      <Text size={-1}>
        A <Text weight="bold">render</Text> carrying an{" "}
        <Text weight="bold">href</Text> stays a link
      </Text>
    }
  >
    example.com
    <ExternalLinkIcon />
  </Button>
);
```

This works the same with a router link:

```tsx
<Button variant="subtle" render={<Link href="/next" />}>
  Next
</Button>
```

## Props

| Prop                    | Type                                         | Default    | Description                                                                |
| ----------------------- | -------------------------------------------- | ---------- | -------------------------------------------------------------------------- |
| `variant`               | `"subtle" \| "ghost"`                        | filled     | How strong the surface is.                                                 |
| `color`                 | `PaletteColor`, such as `"red"` or `"blue"`  | none       | The palette hue for the whole button.                                      |
| `size`                  | `"xsmall" \| "small" \| "medium" \| "large"` | `"medium"` | The control size.                                                          |
| `shape`                 | `"pill" \| "square" \| "circle"`             | none       | `square` and `circle` are for icon-only buttons.                           |
| `loading`               | `boolean`                                    | `false`    | Shows a spinner. Does not disable the button.                              |
| `tooltip`               | `ReactNode`                                  | none       | Tooltip content. A string also names or describes the button.              |
| `w`                     | `number \| "full"`                           | none       | A width in px, or the container's width.                                   |
| `disabled`              | `boolean`                                    | `false`    | Blocks click, Enter, Space and form submit.                                |
| `focusableWhenDisabled` | `boolean`                                    | `true`     | Keeps a disabled button in the tab order. `false` uses native `disabled`.  |
| `render`                | `ReactElement`                               | `<button>` | The element to render as.                                                  |
| `nativeButton`          | `boolean`                                    | inferred   | Only needed when `render` is a component that renders a `<button>` itself. |

Every other prop goes to the underlying [Base UI Button](https://base-ui.com/react/components/button), or to the `render` element when it is a link.

## Accessibility

- **An icon-only button needs a name.** On a `square` or `circle` button, a string `tooltip` becomes the `aria-label`, unless `aria-label` or `aria-labelledby` is already set on the Button or its `render` element. Any other icon-only button needs its own `aria-label`. A tooltip that is not a string never names the button.
- **A string tooltip is read out.** The tooltip itself is visual only. On a button with text, the text stays the name and the tooltip becomes the `aria-description`, so a screen reader hears it without hover. That is how a disabled button says why. The description is left off when it would repeat the name, and when `aria-description` or `aria-describedby` is already set.
- **Disabled is `aria-disabled="true"`,** not the native `disabled` attribute. The button can take focus and keeps it when it becomes disabled. Click, Enter and Space do nothing, and never reach a parent or a form. Pass `focusableWhenDisabled={false}` for native `disabled` and no tab stop.
- **A disabled link keeps its `href`,** since removing it would break router links. It ignores activation and its context menu instead. `focusableWhenDisabled={false}` gives it `tabIndex={-1}`.
- **A loading button is announced as "Loading".** Its label is hidden from assistive tech while it loads.

## Gotchas

### Forms

- A Button is `type="button"`, so it does not submit a `<form>`. Pass `type="submit"` to the one that should.

### Styling

- Set color with `color`, never with a background or border class.
- Set geometry with `size` and `shape`. Classes such as `h-*`, `px-*` or `min-w-*` fight the size step.
- Don't size an icon with a class. Its height comes from `--forms-icon-size`, or `--button-icon-size-large` at `size="large"`, and its width is auto.
- On a colored surface, give a ghost button that surface's `color`. Without one it hovers the neutral `--shade-accent`, which reads as grey on a red card.

### Tooltips

- With a `tooltip`, the Button sits inside an inline-block wrapper. `w` and flex-item props size it within that wrapper, not within the row around it.
- A Base UI `Tooltip.Provider`'s `delay` doesn't change the 300ms, which the button sets on its own trigger. A Provider still gives the instant hand-off from one tooltip to the next.

### `render`

- `href` decides what is a link. `nativeButton` is ignored on a link, `href={undefined}` is not a link, and a function `render` is never treated as one.
- Any other element is made to act as a button, with `role="button"`, without being told to:

  ```tsx
  <Button render={<span />}>Acts as a button</Button>
  ```

- `render={<button />}` stays a native button with its own `type`. A component that renders a `<button>` can't be inspected before it renders, so pass `nativeButton` for one.
- An inferred `nativeButton` holds when a wrapper forwards `nativeButton={undefined}`. Only `true` or `false` overrides it.
- A handler on the link element runs after the Button's own, so `<Link onClick={track} />` keeps tracking. On a disabled link neither runs.

### Testing

- jest-dom's `toBeDisabled()` only sees the native attribute, so it fails on a disabled Button. Assert `aria-disabled="true"`. Inside this repo, use `toBeDisabledForUser()` from `packages/config/vitest.setup.ts`, which accepts either.
