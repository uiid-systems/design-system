# Progress

> A bar that shows how far a task has run. It can also show that a task is running before its size is known.

```tsx
import { Progress } from "@uiid/design-system";

<Progress value={40} label="Uploading files" />;
```

`Progress` is also exported from `@uiid/indicators`. It is built on Base UI's [Progress](https://base-ui.com/react/components/progress).

## Examples

### Basic

`value` is how far the task has run, from 0 to 100 by default. A bar with no `label` needs an `aria-label`.

```tsx
export const Default = () => <Progress value={40} aria-label="Upload" />;
```

### With a label

`label` names the bar. It takes any node, renders above the track, and labels the progressbar for assistive tech.

```tsx
export const WithLabel = () => <Progress value={40} label="Uploading files" />;
```

### Sizes

`size` is `xsmall`, `small`, `medium` (the default) or `large`. It sets the track's thickness. The label row keeps its type size.

```tsx
export const Sizes = () => (
  <Stack gap={4} w="full">
    {SIZES.map((size) => (
      <Progress key={size} size={size} label={size} value={40} />
    ))}
  </Stack>
);
```

### Colors

`color` takes a palette hue and fills the indicator with it. The track stays neutral.

```tsx
export const Colors = () => (
  <Stack gap={4} w="full">
    {PALETTE_HUES.map((color) => (
      <Progress key={color} color={color} label={color} value={40} />
    ))}
  </Stack>
);
```

### Indeterminate

Pass `value={null}` when work has started but its size is not known yet. The indicator sweeps the track. When the user prefers reduced motion, it holds still as a dimmed full bar.

```tsx
export const Indeterminate = () => (
  <Progress value={null} label="Checking for new blunders" />
);
```

### Hiding the value

`hideValue` drops the readout. The value still reaches assistive tech. With `hideValue` and no `label`, Progress renders the track alone, which suits a loading toast or a card footer.

```tsx
export const HideValue = () => (
  <Stack gap={4} w="full">
    <Progress value={60} label="Syncing" hideValue />
    <Progress value={60} size="xsmall" hideValue aria-label="Syncing" />
  </Stack>
);
```

### A custom range

`min` and `max` set the bounds of `value`. They default to 0 and 100.

```tsx
export const MinMax = () => (
  <Progress value={3} min={0} max={5} label="Categories" />
);
```

### Formatting the value

`format` takes `Intl.NumberFormat` options and applies them to the raw value. `locale` sets the locale to format for.

```tsx
export const Format = () => (
  <Progress
    value={3.2}
    max={8}
    label="Downloaded"
    format={{ style: "unit", unit: "gigabyte", maximumFractionDigits: 1 }}
  />
);
```

### A custom readout

A render function on `ValueProps.children` replaces the readout. It receives the formatted string and the raw number. When the readout replaces the number with words, pass `getAriaValueText` too, so screen readers hear what sighted users read.

```tsx
export const CustomValue = () => (
  <Progress
    value={3}
    max={5}
    label="Syncing categories"
    ValueProps={{ children: (_, value) => `${value} of 5` }}
    getAriaValueText={(_, value) => `${value} of 5 categories`}
  />
);
```

### A live task

A long-running task is often indeterminate while it works out how much there is to do, then determinate as each step lands.

```tsx
export const Live = () => {
  const [value, setValue] = useState<number | null>(null);

  useEffect(() => {
    const id = setInterval(() => {
      setValue((current) => {
        if (current === null) return 0;
        if (current >= 100) return null;
        return current + 20;
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <Progress
      value={value}
      label={value === null ? "Checking…" : "Syncing"}
      color="blue"
    />
  );
};
```

### Built from parts

The parts are exported for layouts that `Progress` does not cover. Here the label row sits under the track.

```tsx
export const Composed = () => (
  <ProgressRoot value={70} gap={1}>
    <ProgressTrack>
      <ProgressIndicator />
    </ProgressTrack>
    <ProgressHeader>
      <ProgressLabel>Storage</ProgressLabel>
      <ProgressValue>{(_, value) => `${value} GB of 100 GB`}</ProgressValue>
    </ProgressHeader>
  </ProgressRoot>
);
```

## Props

| Prop               | Type                                         | Default        | Description                                                       |
| ------------------ | -------------------------------------------- | -------------- | ----------------------------------------------------------------- |
| `value`            | `number \| null`                             | required       | The current value. `null` is the indeterminate state.             |
| `min`              | `number`                                     | `0`            | The lowest value.                                                 |
| `max`              | `number`                                     | `100`          | The highest value.                                                |
| `label`            | `ReactNode`                                  | none           | Names the bar. Renders above the track.                           |
| `hideValue`        | `boolean`                                    | `false`        | Hides the readout. Assistive tech still gets the value.           |
| `size`             | `"xsmall" \| "small" \| "medium" \| "large"` | `"medium"`     | The track's thickness.                                            |
| `color`            | `PaletteColor`, such as `"red"` or `"blue"`  | none           | The palette hue for the indicator.                                |
| `format`           | `Intl.NumberFormatOptions`                   | none           | How to format the readout.                                        |
| `locale`           | `Intl.LocalesArgument`                       | runtime locale | The locale to format for.                                         |
| `getAriaValueText` | `(formattedValue, value) => string`          | none           | The text a screen reader hears for the current value.             |
| `RootProps`        | `ProgressRootProps` without `value`          | none           | Props for the root. A top-level prop wins over the same key here. |
| `HeaderProps`      | `ProgressHeaderProps` without `children`     | none           | Props for the row that holds the label and the readout.           |
| `LabelProps`       | `ProgressLabelProps` without `children`      | none           | Props for the label. Its content is `label`.                      |
| `ValueProps`       | `ProgressValueProps`                         | none           | Props for the readout. `children` can be a render function.       |
| `TrackProps`       | `ProgressTrackProps` without `children`      | none           | Props for the track.                                              |
| `IndicatorProps`   | `ProgressIndicatorProps`                     | none           | Props for the indicator.                                          |

Every other prop goes to the underlying [Base UI Progress](https://base-ui.com/react/components/progress) root. The root renders a [`Stack`](../layout/stack.md), so it also takes layout props such as `gap`, `p`, `ax` and `ay`.

## Composition

`Progress` is built from six parts. All of them are exported, and each has a slot prop on `Progress`.

| Part                | Slot prop        | What it is                                                                                                  |
| ------------------- | ---------------- | ----------------------------------------------------------------------------------------------------------- |
| `ProgressRoot`      | `RootProps`      | The root. A `Stack` that takes `value`, `size`, `color` and Base UI's root props.                           |
| `ProgressHeader`    | `HeaderProps`    | The row that holds the label and the readout. A `Group`, so it takes layout props.                          |
| `ProgressLabel`     | `LabelProps`     | The label.                                                                                                  |
| `ProgressValue`     | `ValueProps`     | The readout. Its `children` can be a render function that receives the formatted string and the raw number. |
| `ProgressTrack`     | `TrackProps`     | The track. Holds the indicator.                                                                             |
| `ProgressIndicator` | `IndicatorProps` | The filled part of the track.                                                                               |

## Styling

### Layout defaults

- The root defaults to `gap={2}` and `w="full"`. The header defaults to `gap={2}`, `ay="center"` and `w="full"`. Pass any of them to change it.
- `w={null}` releases the fill and writes no width. Set it on `Progress`, or as `w: null` in `RootProps` or `HeaderProps`.
- The root never shrinks below `--progress-min-width` (8rem), so a bare bar stays visible in a shrink-to-fit container. Set `--progress-min-width` lower, or to `0`, for a narrower slot.

### CSS variables

Every color and dimension reads a `--progress-*` variable, so you can retune a single bar from CSS without reaching into its parts.

| Variable                            | What it sets                                  |
| ----------------------------------- | --------------------------------------------- |
| `--progress-min-width`              | The narrowest the root can get.               |
| `--progress-track-color`            | The track's color.                            |
| `--progress-indicator-color`        | The indicator's color.                        |
| `--progress-track-height`           | The track's thickness.                        |
| `--progress-radius`                 | The corner radius of the track and indicator. |
| `--progress-indeterminate-width`    | The width of the sweeping segment.            |
| `--progress-indeterminate-duration` | How long one sweep takes.                     |

## Accessibility

- **A bar with no `label` has no accessible name.** Base UI only links a name when a label renders. Pass `aria-label` instead: `<Progress value={null} hideValue aria-label="Syncing" />`.
- **`hideValue` is a visual choice only.** The value still reaches assistive tech through `aria-valuenow` and `aria-valuetext`.
- **A readout in words needs `getAriaValueText`.** When `ValueProps.children` replaces the number with words, pass `getAriaValueText` so screen readers hear the same thing.
- **The sweep respects `prefers-reduced-motion`.** With reduced motion the indeterminate bar holds still as a dimmed full bar.

## Gotchas

- Pass `value={null}`, not `0`, while a task works out how much there is to do. `0` reads as "nothing done yet" and `null` reads as "working".
- `value` has no default. Base UI requires it, so Progress does not default it.
- An indeterminate bar shows no readout, unless `ValueProps.children` is a render function that supplies one.
- `HeaderProps`, `LabelProps` and `TrackProps` take no `children`, since Progress fills those parts itself. The label's content comes from `label`.
- When a top-level prop and `RootProps` set the same key, the top-level prop wins.
