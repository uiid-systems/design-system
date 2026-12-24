# ToggleButton

> A button with an on/off state. It can show a different icon or label when it is pressed.

```tsx
import { ToggleButton } from "@uiid/design-system";

<ToggleButton defaultPressed>Favorite</ToggleButton>;
```

`ToggleButton` is also exported from `@uiid/buttons`. It renders a [`Button`](/buttons/button.md) and takes Button's styling props: `variant`, `size`, `shape`, `color`, `w`, `loading` and `tooltip`. For a button that triggers an action and does not stay pressed, use `Button`.

## Examples

### Basic

A ToggleButton tracks its own pressed state. Click it to press it, and click again to release it.

```tsx
export const Default = () => <ToggleButton>Favorite</ToggleButton>;
```

### Pressed

`defaultPressed` sets the starting state of an uncontrolled toggle. To control the state yourself, pass `pressed` and `onPressedChange`.

```tsx
export const Pressed = () => (
  <Group gap={2}>
    <ToggleButton>Unpressed</ToggleButton>
    <ToggleButton defaultPressed>Pressed</ToggleButton>
    <ToggleButton disabled>Disabled</ToggleButton>
    <ToggleButton disabled defaultPressed>
      Disabled pressed
    </ToggleButton>
  </Group>
);
```

A controlled toggle:

```tsx
const [pressed, setPressed] = useState(false);

<ToggleButton pressed={pressed} onPressedChange={setPressed}>
  Favorite
</ToggleButton>;
```

### Swapping the icon

`icon={{ pressed, unpressed }}` shows a different icon in each state. This is common for favorite, like, follow and theme toggles.

```tsx
export const DynamicIcon = () => (
  <Group gap={2}>
    <ToggleButton
      shape="square"
      aria-label="Favorite"
      icon={{ pressed: <HeartIcon fill="red" />, unpressed: <HeartIcon /> }}
    />
    <ToggleButton
      icon={{ pressed: <HeartIcon fill="red" />, unpressed: <HeartIcon /> }}
    >
      Favorite
    </ToggleButton>
  </Group>
);
```

### Swapping the label

`text={{ pressed, unpressed }}` shows a different label in each state. It overrides `children`. Without `text`, `children` renders in both states.

```tsx
export const DynamicText = () => (
  <Group gap={2}>
    <ToggleButton
      variant="subtle"
      text={{ pressed: "Following", unpressed: "Follow" }}
    />
    <ToggleButton text={{ pressed: "Saved", unpressed: "Save" }} />
  </Group>
);
```

### Swapping both

`icon` and `text` work together.

```tsx
export const IconAndText = () => (
  <Group gap={2}>
    <ToggleButton
      variant="subtle"
      icon={{ pressed: <SunIcon stroke="gold" />, unpressed: <MoonIcon /> }}
      text={{ pressed: "Light mode", unpressed: "Dark mode" }}
    />
    <ToggleButton
      icon={{ pressed: <HeartIcon fill="red" />, unpressed: <HeartIcon /> }}
      text={{ pressed: "Liked", unpressed: "Like" }}
    />
  </Group>
);
```

## Props

| Prop              | Type                                           | Default | Description                                           |
| ----------------- | ---------------------------------------------- | ------- | ----------------------------------------------------- |
| `pressed`         | `boolean`                                      | none    | The pressed state, when you control it.               |
| `defaultPressed`  | `boolean`                                      | `false` | The starting state, when you don't.                   |
| `onPressedChange` | `(pressed: boolean, eventDetails) => void`     | none    | Called when the pressed state changes.                |
| `icon`            | `{ pressed: ReactNode; unpressed: ReactNode }` | none    | The icon for each state. It renders before the label. |
| `text`            | `{ pressed: string; unpressed: string }`       | none    | The label for each state. Overrides `children`.       |

Every other prop goes to the underlying [Base UI Toggle](https://base-ui.com/react/components/toggle) and the [`Button`](/buttons/button.md) it renders, except `render`, `nativeButton` and `type`, which ToggleButton does not take.

## Accessibility

- **`aria-pressed` is managed for you.** The underlying primitive is Base UI Toggle, which sets it from the pressed state.
- **`Enter` and `Space` toggle the state.**
- **An icon-only toggle needs a name.** Pass `aria-label`, as on an icon-only [`Button`](/buttons/button.md).

## Gotchas

- ToggleButton owns the element it renders, so it takes no `render` or `nativeButton`.
- It is always `type="button"`. `type` is not a prop.
- Style the pressed state with the `[data-pressed]` attribute.
