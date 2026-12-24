# Shimmer

> A line of text with a soft highlight that sweeps across it in a loop. It is the pending-state pattern from AI chat UIs, such as "Thinking…".

```tsx
import { Shimmer } from "@uiid/design-system";

<Shimmer>Thinking…</Shimmer>;
```

`Shimmer` is also exported from `@uiid/typography`. It is built on [`Text`](/typography/text.md). Use it to show that something is in progress without a spinner: a reasoning step, a tool call or a status line.

## Examples

### Basic

The label stays readable the whole time. The glyphs are real text in the color `Text` resolves, with a glint passing through.

```tsx
export const Basic = () => <Shimmer>Thinking…</Shimmer>;
```

### Sizes

Any `Text` prop styles the label. `size`, `weight`, `family`, `color`, `emphasis`, the spacing props and `render` all pass through.

```tsx
export const Sizes = () => (
  <>
    <Shimmer render={<p />} my={2} size={-1}>
      Thinking…
    </Shimmer>
    <Shimmer render={<p />} my={2} size={0}>
      Thinking…
    </Shimmer>
    <Shimmer render={<p />} my={2} size={1}>
      Thinking…
    </Shimmer>
    <Shimmer render={<p />} my={2} size={2}>
      Thinking…
    </Shimmer>
    <Shimmer render={<p />} my={2} size={3}>
      Thinking…
    </Shimmer>
    <Shimmer render={<p />} my={2} size={4}>
      Thinking…
    </Shimmer>
  </>
);
```

### Colors

Shimmer has no color props of its own. The base color is whatever `Text` resolves: the default foreground, a palette `color` or an `emphasis`. A blue label shimmers in blue.

```tsx
export const Color = () => (
  <>
    <Shimmer render={<p />} my={2} color="blue">
      Searching the web…
    </Shimmer>
    <Shimmer render={<p />} my={2} color="purple">
      Reasoning…
    </Shimmer>
    <Shimmer render={<p />} my={2} color="green">
      Running tests…
    </Shimmer>
    <Shimmer render={<p />} my={2} color="neutral">
      Generating…
    </Shimmer>
  </>
);
```

An `emphasis` works the same way:

```tsx
<Shimmer emphasis="muted">Generating…</Shimmer>
```

### Duration and spread

`duration` is the time one sweep takes, in ms. `spread` is the highlight's width per character, in px, so a longer label gets a proportionally wider band.

```tsx
export const DurationAndSpread = () => (
  <>
    <Shimmer render={<p />} my={2} duration={1000}>
      A faster sweep, one second per pass
    </Shimmer>
    <Shimmer render={<p />} my={2} duration={4000}>
      A slower sweep, four seconds per pass
    </Shimmer>
    <Shimmer render={<p />} my={2} spread={1}>
      A narrow highlight, one pixel per character
    </Shimmer>
    <Shimmer render={<p />} my={2} spread={6}>
      A wide highlight, six pixels per character
    </Shimmer>
  </>
);
```

## Props

| Prop       | Type     | Default  | Description                                                               |
| ---------- | -------- | -------- | ------------------------------------------------------------------------- |
| `children` | `string` | required | The text to shimmer. A string only, since its length sizes the highlight. |
| `duration` | `number` | `2000`   | The duration of one sweep, in ms.                                         |
| `spread`   | `number` | `2`      | The highlight's width per character, in px.                               |

Every other prop goes to [`Text`](/typography/text.md).

## Styling

- The animation is one CSS keyframe. A soft band in the text's own hue slides over the text's color, and both are clipped to the glyphs. There is no JavaScript and no dependency, and it renders on the server.
- The highlight is the hue's `--palette-tint-border`, a soft wash a few steps toward the page, so the glyphs stay legible under the band in both themes.
- A label with no `color` or `emphasis` falls back to `--shade-accent`, a light gray wash.

## Accessibility

- **It is static when motion or gradients are off.** Under `prefers-reduced-motion`, in print and in forced colors mode it renders as plain text, with no sweep and no text clipping.
- **The content stays real text.** It is a plain text node, so selection, find-in-page and screen readers see ordinary text.
- **The animation announces nothing.** If the pending state needs announcing, put `aria-busy` or a live region on the surrounding status.

## Gotchas

- `children` must be a string. The highlight fades in and out over `children.length × spread` px on each side of its center.
- The element sizes itself to its text with `width: fit-content`. A block `render` such as `<p />` shrinks to the label, and the sweep covers the text and not the container. A parent's `text-align: center` no longer centers it, so use the parent's layout props.
- Each Shimmer runs on its own clock. Several mounted at different times are not in phase.
- Shimmer turns off the text box trim that `Text` applies at sizes `2` and up, so the clipped glyphs keep their descenders and accents. A large Shimmer is a little taller than a `Text` of the same size.
