# Slider

> A control for picking a value in a range by dragging a thumb along a track. The current value is shown beside the track.

```tsx
import { Slider } from "@uiid/design-system";

<Slider label="Volume" defaultValue={40} />;
```

`Slider` is also exported from `@uiid/forms`. To type an exact number, use [`NumberField`](../number-field/README.md).

## Examples

### With a label

`label` and `description` put a label above the slider and help text below it, so you don't compose a [`Field`](../field/README.md) yourself.

<!-- example: WithLabel -->

### Sizes

`size` is `xsmall`, `small`, `medium` (the default) or `large`. The row height, inline padding and readout match an Input of the same size, and the thumb and track scale with them.

<!-- example: Sizes -->

### Colors

`color` takes a palette hue. It colors the filled part of the track and the thumb. The unfilled track and the surface around it stay neutral.

<!-- example: Colors -->

### Range

An array value gives one thumb per entry, so a two-value slider is a range.

<!-- example: Range -->

### Min, max and step

`min` and `max` bound the range and `step` sets the increment. `largeStep` applies while Shift is held.

<!-- example: MinMaxStep -->

### Formatting

`format` takes `Intl.NumberFormat` options and applies them to the readout.

<!-- example: Format -->

### Custom readout

`ValueProps.children` replaces the readout. It is a render function that receives the formatted strings and the raw numbers.

<!-- example: CustomValue -->

### Vertical

`orientation="vertical"` runs the slider top to bottom.

<!-- example: Vertical -->

### Ghost

`variant="ghost"` drops the resting surface around the track.

<!-- example: Ghost -->

### Disabled

`disabled` blocks the thumb and dims the label and description with it.

<!-- example: Disabled -->

### Invalid

Give the slider a `name` and a surrounding [`Form`](../form/README.md) puts the matching entry of its `errors` map on it.

<!-- example: Invalid -->

### Controlled

Leave `value` unset and the slider keeps its own state, starting from `defaultValue`. Pass `value` and `onValueChange` to drive it yourself.

<!-- example: Controlled -->

### Change and commit

`onValueChange` fires on every step of a drag. `onValueCommitted` fires once, when the pointer releases, a key lifts or the track is pressed. Drag a thumb to see the two counts diverge.

<!-- example: Committed -->

## Props

| Prop               | Type                                         | Default    | Description                                                                                                               |
| ------------------ | -------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------- |
| `label`            | `ReactNode`                                  | none       | The label above the slider.                                                                                               |
| `description`      | `ReactNode`                                  | none       | Help text below the slider.                                                                                               |
| `action`           | `ReactNode`                                  | none       | Content for the field's action slot, passed to [`Field`](../field/README.md).                                             |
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
- **A slider lines up with an input of the same `size`.** The root is a control surface and uses [`Input`](../input/README.md)'s styles for it.
- **A `render` of your own on the root or the control replaces the `Group`.** Layout props passed beside it then reach your element as plain attributes.
