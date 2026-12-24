# Kbd

> A keyboard key or shortcut, drawn as a keycap. It can light up while the user holds the shortcut it shows.

```tsx
import { Kbd } from "@uiid/design-system";

<Kbd hotkey={["meta", "k"]} />;
```

`Kbd` is also exported from `@uiid/indicators`. Use it to show a shortcut next to the action it triggers.

## Examples

### A shortcut

`hotkey` is the list of keys to show. `["meta", "k"]` renders `⌘ + K`.

```tsx
export const Default = () => <Kbd hotkey={["meta", "k"]} />;
```

### Key symbols

The modifiers `meta`, `ctrl`, `alt` and `shift` render as `⌘`, `⌃`, `⌥` and `⇧`. Named keys such as `enter`, `escape`, `tab` and the arrows render as symbols too. Any other key is uppercased.

```tsx
export const Symbols = () => (
  <Group gap={2} wrap>
    <Kbd hotkey={["meta"]} />
    <Kbd hotkey={["ctrl"]} />
    <Kbd hotkey={["alt"]} />
    <Kbd hotkey={["shift"]} />
    <Kbd hotkey={["enter"]} />
    <Kbd hotkey={["escape"]} />
    <Kbd hotkey={["tab"]} />
    <Kbd hotkey={["arrowup"]} />
    <Kbd hotkey={["meta", "shift", "p"]} />
  </Group>
);
```

### Lighting up when pressed

Kbd listens on `window` whenever `hotkey` is set, and the keycap lights up while that shortcut is held. Users can try the shortcut in place.

```tsx
export const Hotkey = () => (
  <Group gap={2} ay="center">
    <Text emphasis="muted">Press</Text>
    <Kbd hotkey={["shift", "k"]} />
  </Group>
);
```

### Controlling the lit state

`active` sets the lit state yourself and turns the listener off. Use it for a key the app presses on the user's behalf, or for a still frame in documentation.

```tsx
export const Active = () => (
  <Group gap={2}>
    <Kbd hotkey={["enter"]} active={false} />
    <Kbd hotkey={["enter"]} active />
  </Group>
);
```

## Props

| Prop     | Type       | Default | Description                                                                  |
| -------- | ---------- | ------- | ---------------------------------------------------------------------------- |
| `hotkey` | `string[]` | none    | The keys to show and to listen for.                                          |
| `active` | `boolean`  | none    | Sets the lit state. When set, even to `false`, Kbd stops listening for keys. |

Every other prop goes to the `<kbd>` element, except `children`, which Kbd does not take. The keys come from `hotkey`.

## Keys

Keys are case-insensitive.

| Kind       | Keys                                                                                                        | Rendered as                                      |
| ---------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| Modifiers  | `meta`, `ctrl`, `alt`, `shift`                                                                              | `⌘`, `⌃`, `⌥`, `⇧`                               |
| Named keys | `enter`, `backspace`, `delete`, `escape`, `tab`, `space`, `arrowup`, `arrowdown`, `arrowleft`, `arrowright` | `↵`, `⌫`, `⌦`, `⎋`, `⇥`, `␣`, `↑`, `↓`, `←`, `→` |
| Any other  | Such as `k` or `1`                                                                                          | Uppercased                                       |

## Gotchas

- The keycap only reflects the shortcut. It does not run it, so bind the action itself elsewhere.
- A hotkey matches only when exactly its modifiers are held. `["meta", "k"]` does not light up for `⌘ + ⇧ + K`.
- A hotkey of modifiers alone matches when the last of them goes down.
- When a modifier changes the typed character (macOS Option+B types `∫`), a letter or digit matches on its physical key instead. On macOS with a remapped layout such as Dvorak, an `alt` + letter hotkey therefore follows the QWERTY position of the key.
- Kbd ignores the pointer and its text cannot be selected, so it never steals a click from the control it labels.
