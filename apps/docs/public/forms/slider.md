# Slider

> A control for picking a value in a range by dragging a thumb along a track. The current value is shown beside the track.

```tsx
import { Slider } from "@uiid/design-system";

<Slider label="Volume" defaultValue={40} />;
```

`Slider` is also exported from `@uiid/forms`. To type an exact number, use [`NumberField`](/forms/number-field.md).

## Examples

### With a label

`label` and `description` put a label above the slider and help text below it, so you don't compose a [`Field`](/forms/field.md) yourself.

```tsx
export const WithLabel = () => (
  <Slider label="Volume" description={DESCRIPTION} defaultValue={40} />
);
```

### Sizes

`size` is `xsmall`, `small`, `medium` (the default) or `large`. The row height, inline padding and readout match an Input of the same size, and the thumb and track scale with them.

```tsx
export const Sizes = () => (
  <Stack gap={4}>
    {SIZES.map((size) => (
      <Slider key={size} size={size} label={size} defaultValue={40} />
    ))}
  </Stack>
);
```

### Colors

`color` takes a palette hue. It colors the filled part of the track and the thumb. The unfilled track and the surface around it stay neutral.

```tsx
export const Colors = () => (
  <Stack gap={4}>
    {PALETTE_HUES.map((color) => (
      <Slider key={color} color={color} label={color} defaultValue={40} />
    ))}
  </Stack>
);
```

### Range

An array value gives one thumb per entry, so a two-value slider is a range.

```tsx
export const Range = () => (
  <Slider label="Price range" defaultValue={[25, 75]} />
);
```

### Min, max and step

`min` and `max` bound the range and `step` sets the increment. `largeStep` applies while Shift is held.

```tsx
export const MinMaxStep = () => (
  <Stack gap={6}>
    <Slider label="0 to 100, step 1" defaultValue={40} />
    <Slider
      label="0 to 10, step 0.5"
      min={0}
      max={10}
      step={0.5}
      defaultValue={5}
    />
    <Slider
      label="Step 10, shift for 20"
      step={10}
      largeStep={20}
      defaultValue={30}
    />
  </Stack>
);
```

### Formatting

`format` takes `Intl.NumberFormat` options and applies them to the readout.

```tsx
export const Format = () => (
  <Stack gap={6}>
    <Slider
      label="Budget"
      format={{ style: "currency", currency: "USD" }}
      min={0}
      max={1000}
      step={50}
      defaultValue={400}
    />
    <Slider
      label="Completion"
      format={{ style: "percent" }}
      min={0}
      max={1}
      step={0.05}
      defaultValue={0.65}
    />
  </Stack>
);
```

### Custom readout

`ValueProps.children` replaces the readout. It is a render function that receives the formatted strings and the raw numbers.

```tsx
export const CustomValue = () => (
  <Slider
    label="Price range"
    defaultValue={[25, 75]}
    ValueProps={{
      children: (formatted) => `${formatted[0]} to ${formatted[1]}`,
    }}
  />
);
```

### Vertical

`orientation="vertical"` runs the slider top to bottom.

```tsx
export const Vertical = () => (
  <Slider orientation="vertical" label="Volume" defaultValue={40} />
);
```

### Ghost

`variant="ghost"` drops the resting surface around the track.

```tsx
export const Ghost = () => (
  <Slider variant="ghost" label="Volume" defaultValue={40} />
);
```

### Disabled

`disabled` blocks the thumb and dims the label and description with it.

```tsx
export const Disabled = () => (
  <Slider disabled label="Volume" defaultValue={40} />
);
```

### Invalid

Give the slider a `name` and a surrounding [`Form`](/forms/form.md) puts the matching entry of its `errors` map on it.

```tsx
export const Invalid = () => (
  <Form errors={{ volume: ERROR }}>
    <Slider name="volume" label="Volume" defaultValue={5} />
  </Form>
);
```

### Controlled

Leave `value` unset and the slider keeps its own state, starting from `defaultValue`. Pass `value` and `onValueChange` to drive it yourself.

```tsx
export const Controlled = () => {
  const [value, setValue] = useState<number | readonly number[]>(40);

  return (
    <Stack gap={3}>
      <Slider label="Volume" value={value} onValueChange={setValue} />
      <Text size={-1} emphasis="muted">
        Value: {String(value)}
      </Text>
    </Stack>
  );
};
```

### Change and commit

`onValueChange` fires on every step of a drag. `onValueCommitted` fires once, when the pointer releases, a key lifts or the track is pressed. Drag a thumb to see the two counts diverge.

```tsx
export const Committed = () => {
  const [value, setValue] = useState<number | readonly number[]>([25, 75]);
  const [changes, setChanges] = useState(0);
  const [commits, setCommits] = useState(0);

  return (
    <Stack gap={3}>
      <Slider
        label="Price range"
        description="Local state moves the thumbs; only a commit would hit the server."
        value={value}
        onValueChange={(next) => {
          setValue(next);
          setChanges((count) => count + 1);
        }}
        onValueCommitted={() => setCommits((count) => count + 1)}
      />
      <Text size={-1} emphasis="muted" family="mono">
        onValueChange ×{changes} · onValueCommitted ×{commits}
      </Text>
    </Stack>
  );
};
```

## Props

| Prop               | Type                                         | Default    | Description                                                                                                               |
| ------------------ | -------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------- |
| `label`            | `ReactNode`                                  | none       | The label above the slider.                                                                                               |
| `description`      | `ReactNode`                                  | none       | Help text below the slider.                                                                                               |
| `action`           | `ReactNode`                                  | none       | Content for the field's action slot, passed to [`Field`](/forms/field.md).                                                |
| `size`             | `"xsmall" \| "small" \| "medium" \| "large"` | `"medium"` | The control size.                                                                                                         |
| `variant`          | `"ghost"`                                    | filled     | `ghost` drops the resting surface.                                                                                        |
| `color`            | `PaletteColor`, such as `"red"` or `"blue"`  | none       | The palette hue for the filled track and the thumb.                                                                       |
| `onValueChange`    | `(value, eventDetails) => void`              | none       | Fires on every step of a drag.                                                                                            |
| `onValueCommitted` | `(value, eventDetails) => void`              | none       | Fires once the interaction settles. Use it for work that writes or fetches.                                               |
| `RootProps`        | `SliderRootProps`                            | none       | Reaches the root. A top-level prop wins over the same key here.                                                           |
| `ControlProps`     | `SliderControlProps`                         | none       | Reaches the control, the area that takes the drag.                                                                        |
| `TrackProps`       | `SliderTrackProps`                           | none       | Reaches the track.                                                                                                        |
| `IndicatorProps`   | `SliderIndicatorProps`                       | none       | Reaches the filled part of the track.                                                                                     |
| `ThumbProps`       | `SliderThumbProps`                           | none       | Reaches every thumb.                                                                                                      |
| `ValueProps`       | `SliderValueProps`                           | none       | Reaches the readout. Its `children` render function replaces the readout.                                                 |
| `FieldProps`       | `FieldProps`                                 | none       | Reaches the Field around the slider. Takes no `name`, `disabled`, `size`, `label`, `description`, `action` or `children`. |

Every other prop, including `value`, `defaultValue`, `min`, `max`, `step`, `largeStep`, `format`, `orientation`, `name` and `disabled`, goes to the underlying [Base UI Slider](https://base-ui.com/react/components/slider) root. The root also takes layout props, described below.

## Composition

`SliderRoot`, `SliderLabel`, `SliderValue`, `SliderControl`, `SliderTrack`, `SliderIndicator` and `SliderThumb` are exported, so you can build a slider from its parts.

## Layout

The root and `SliderControl` each render a `Group`. The slider's own props, `RootProps` and `ControlProps` take its layout props (`gap`, `p`, `ax`, `ay`, `w` and the rest) alongside Base UI's.

| Part    | Defaults                            |
| ------- | ----------------------------------- |
| Root    | `gap={2}`, `ay="center"`            |
| Control | `ay="center"`, `px={3}`, `w="full"` |

Pass any of them to change it. `w="full"` on the slider fills its container. `w={null}` on `ControlProps` releases the control's fill.

## Gotchas

- **Pick the change handler by what it costs.** `onValueChange` suits cheap per-step work, such as mirroring the value into local state or moving a preview. Put anything that writes, fetches or navigates on `onValueCommitted`.
- **Don't derive `value` from expensive work.** If `value` only updates when that work resolves, the thumb can't move until then. It lags the pointer and snaps back, and the slider looks broken when the handler is at fault. Keep the thumb on local state and report on commit.
- **The number of thumbs comes from the value.** Slider renders one thumb per entry of `value`, or of `defaultValue` when `value` is unset.
- **A slider lines up with an input of the same `size`.** The root is a control surface and uses [`Input`](/forms/input.md)'s styles for it.
- **A `render` of your own on the root or the control replaces the `Group`.** Layout props passed beside it then reach your element as plain attributes.
