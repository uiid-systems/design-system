# ToggleButton

> A button with an on/off state. It can show a different icon or label when it is pressed.

```tsx
import { ToggleButton } from "@uiid/design-system";

<ToggleButton defaultPressed>Favorite</ToggleButton>;
```

`ToggleButton` is also exported from `@uiid/buttons`. It renders a [`Button`](../button/README.md) and takes Button's styling props: `variant`, `size`, `shape`, `color`, `w`, `loading` and `tooltip`. For a button that triggers an action and does not stay pressed, use `Button`.

## Examples

### Basic

A ToggleButton tracks its own pressed state. Click it to press it, and click again to release it.

<!-- example: Default -->

### Pressed

`defaultPressed` sets the starting state of an uncontrolled toggle. To control the state yourself, pass `pressed` and `onPressedChange`.

<!-- example: Pressed -->

A controlled toggle:

```tsx
const [pressed, setPressed] = useState(false);

<ToggleButton pressed={pressed} onPressedChange={setPressed}>
  Favorite
</ToggleButton>;
```

### Swapping the icon

`icon={{ pressed, unpressed }}` shows a different icon in each state. This is common for favorite, like, follow and theme toggles.

<!-- example: DynamicIcon -->

### Swapping the label

`text={{ pressed, unpressed }}` shows a different label in each state. It overrides `children`. Without `text`, `children` renders in both states.

<!-- example: DynamicText -->

### Swapping both

`icon` and `text` work together.

<!-- example: IconAndText -->

## Props

| Prop              | Type                                           | Default | Description                                           |
| ----------------- | ---------------------------------------------- | ------- | ----------------------------------------------------- |
| `pressed`         | `boolean`                                      | none    | The pressed state, when you control it.               |
| `defaultPressed`  | `boolean`                                      | `false` | The starting state, when you don't.                   |
| `onPressedChange` | `(pressed: boolean, eventDetails) => void`     | none    | Called when the pressed state changes.                |
| `icon`            | `{ pressed: ReactNode; unpressed: ReactNode }` | none    | The icon for each state. It renders before the label. |
| `text`            | `{ pressed: string; unpressed: string }`       | none    | The label for each state. Overrides `children`.       |

Every other prop goes to the underlying [Base UI Toggle](https://base-ui.com/react/components/toggle) and the [`Button`](../button/README.md) it renders, except `render`, `nativeButton` and `type`, which ToggleButton does not take.

## Accessibility

- **`aria-pressed` is managed for you.** The underlying primitive is Base UI Toggle, which sets it from the pressed state.
- **`Enter` and `Space` toggle the state.**
- **An icon-only toggle needs a name.** Pass `aria-label`, as on an icon-only [`Button`](../button/README.md).

## Gotchas

- ToggleButton owns the element it renders, so it takes no `render` or `nativeButton`.
- It is always `type="button"`. `type` is not a prop.
- Style the pressed state with the `[data-pressed]` attribute.
