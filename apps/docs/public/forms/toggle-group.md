# Toggle Group

> A row of toggles that work as one control. Use it as a segmented picker for a small set of options that are always visible.

```tsx
import { Toggle, ToggleGroup } from "@uiid/design-system";

<ToggleGroup defaultValue={["monthly"]}>
  <Toggle value="monthly">Monthly</Toggle>
  <Toggle value="yearly">Yearly</Toggle>
</ToggleGroup>;
```

`ToggleGroup` and `Toggle` are also exported from `@uiid/forms`. It suits two to four options worth showing at once. For a longer list, use [`Select`](/forms/select.md). For a form value with a label row, use [`RadioGroup`](/forms/radio-group.md).

## Examples

### Single selection

Children are `Toggle` elements, each with its own `value`. Without `multiple` the toggles are mutually exclusive, and a sliding indicator sits behind the pressed one.

```tsx
export const Default = () => (
  <ToggleGroup defaultValue={["monthly"]}>
    <Toggle value="monthly">Monthly</Toggle>
    <Toggle value="yearly">Yearly</Toggle>
  </ToggleGroup>
);
```

### Icons

A toggle can hold an icon in place of text. An icon-only group needs an `aria-label` on every toggle.

```tsx
export const WithIcons = () => (
  <ToggleGroup defaultValue={["system"]}>
    <Toggle value="light" aria-label="Light theme">
      <SunIcon />
    </Toggle>
    <Toggle value="dark" aria-label="Dark theme">
      <MoonIcon />
    </Toggle>
    <Toggle value="system" aria-label="Match the system theme">
      <MonitorSmartphoneIcon />
    </Toggle>
  </ToggleGroup>
);
```

### Sizes

`size` is `xsmall`, `small`, `medium` (the default) or `large`. It sets the group's height and each toggle's inline padding, font size and icon size.

```tsx
export const Sizes = () => (
  <Stack gap={4} ax="start">
    {SIZES.map((size) => (
      <ToggleGroup key={size} size={size} defaultValue={["monthly"]}>
        <Toggle value="monthly">Monthly</Toggle>
        <Toggle value="yearly">Yearly</Toggle>
      </ToggleGroup>
    ))}
  </Stack>
);
```

### Ghost

`variant="ghost"` drops the container's background and border, leaving only the moving indicator.

```tsx
export const Ghost = () => (
  <ToggleGroup variant="ghost" defaultValue={["monthly"]}>
    <Toggle value="monthly">Monthly</Toggle>
    <Toggle value="yearly">Yearly</Toggle>
  </ToggleGroup>
);
```

### Vertical

`orientation="vertical"` stacks the toggles. Arrow-key navigation follows the axis, so a vertical group moves with Up and Down.

```tsx
export const Vertical = () => (
  <ToggleGroup orientation="vertical" defaultValue={["left"]}>
    <Toggle value="left">Left</Toggle>
    <Toggle value="center">Center</Toggle>
    <Toggle value="right">Right</Toggle>
  </ToggleGroup>
);
```

### Full width

The group fits its toggles by default. `w="full"` stretches it across its container. A horizontal group shares the width evenly between its toggles, however long their labels are. A vertical group stretches each toggle across it.

```tsx
export const Fullwidth = () => (
  <Stack gap={4} w="full">
    <ToggleGroup w="full" defaultValue={["monthly"]}>
      <Toggle value="monthly">Monthly</Toggle>
      <Toggle value="yearly">Yearly</Toggle>
      <Toggle value="lifetime">Lifetime</Toggle>
    </ToggleGroup>
    <ToggleGroup w="full" defaultValue={["system"]}>
      <Toggle value="light" aria-label="Light theme">
        <SunIcon />
      </Toggle>
      <Toggle value="dark" aria-label="Dark theme">
        <MoonIcon />
      </Toggle>
      <Toggle value="system" aria-label="Match the system theme">
        <MonitorSmartphoneIcon />
      </Toggle>
    </ToggleGroup>
    <ToggleGroup w="full" orientation="vertical" defaultValue={["left"]}>
      <Toggle value="left">Left</Toggle>
      <Toggle value="center">Center</Toggle>
      <Toggle value="right">Right</Toggle>
    </ToggleGroup>
  </Stack>
);
```

### Multiple

`multiple` lets several toggles be pressed at once, and pressing one again releases it. There is no sliding indicator in this mode. Each pressed toggle has its own background.

```tsx
export const Multiple = () => (
  <ToggleGroup multiple defaultValue={["bold", "underline"]}>
    <Toggle value="bold" aria-label="Bold">
      <BoldIcon />
    </Toggle>
    <Toggle value="italic" aria-label="Italic">
      <ItalicIcon />
    </Toggle>
    <Toggle value="underline" aria-label="Underline">
      <UnderlineIcon />
    </Toggle>
  </ToggleGroup>
);
```

### Disabled

`disabled` on the group disables every toggle. `disabled` on one `Toggle` disables only that one.

```tsx
export const Disabled = () => (
  <Stack gap={4} ax="start">
    <ToggleGroup disabled defaultValue={["monthly"]}>
      <Toggle value="monthly">Monthly</Toggle>
      <Toggle value="yearly">Yearly</Toggle>
    </ToggleGroup>
    <ToggleGroup defaultValue={["monthly"]}>
      <Toggle value="monthly">Monthly</Toggle>
      <Toggle value="yearly" disabled>
        Yearly
      </Toggle>
    </ToggleGroup>
  </Stack>
);
```

### Controlled

Leave `value` unset and the group keeps its own state, starting from `defaultValue`. Pass `value` and `onValueChange` to drive it yourself. `value` is always an array, even with single selection.

```tsx
export const Controlled = () => {
  const [value, setValue] = useState<string[]>(["monthly"]);

  return (
    <Stack gap={3} ax="start">
      <ToggleGroup value={value} onValueChange={setValue}>
        <Toggle value="monthly">Monthly</Toggle>
        <Toggle value="yearly">Yearly</Toggle>
      </ToggleGroup>
      <Text size={-1} emphasis="muted">
        Pressed: {value.length ? value.join(", ") : "none"}
      </Text>
    </Stack>
  );
};
```

## Props

| Prop      | Type                                         | Default    | Description                                           |
| --------- | -------------------------------------------- | ---------- | ----------------------------------------------------- |
| `size`    | `"xsmall" \| "small" \| "medium" \| "large"` | `"medium"` | The control size.                                     |
| `variant` | `"ghost"`                                    | filled     | `ghost` drops the container's background and border.  |
| `w`       | `number \| "full" \| "screen" \| null`       | none       | The group's width. Unset, the group fits its toggles. |

Every other prop, including `value`, `defaultValue`, `onValueChange`, `multiple`, `orientation` and `disabled`, goes to the underlying [Base UI Toggle Group](https://base-ui.com/react/components/toggle-group).

### Toggle

`Toggle` is Base UI's [Toggle](https://base-ui.com/react/components/toggle) and takes its props, such as `value`, `disabled` and `onPressedChange`. The one difference is that `className` is a string, because the group merges its own class into it. Its types are exported as `ToggleProps`, `ToggleState` and `ToggleChangeEventDetails`.

## Accessibility

- **An icon-only toggle needs a name.** Pass `aria-label` on every `Toggle` that has no text.
- **Arrow keys follow the orientation.** Left and Right move through a horizontal group, Up and Down through a vertical one.

## Gotchas

### Value

- `value` and `defaultValue` are arrays, even with single selection.
- `onValueChange` is Base UI's own handler. It receives the new array and the event details, and calling `eventDetails.cancel()` refuses the change. A group whose values are a string union hands that union back.
- A single-selection group that holds a value keeps one. Pressing the pressed toggle again, by pointer or keyboard, changes nothing and does not call `onValueChange`.
- A `Toggle`'s own `onPressedChange` still receives `false` for that refused press, because Base UI calls it before the group's handler. The toggle stays pressed.
- A group can start empty: leave out `defaultValue` or pass `value={[]}`. It shows no indicator until a toggle is pressed.

### Layout and styling

- The group fits its toggles and does not stretch to fill its container, so it can be dropped into a layout without being sized down. Pass `w="full"` when it should fill the row.
- Style a toggle's pressed state through `data-pressed`, not through `className`.
