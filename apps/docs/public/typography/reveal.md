# Reveal

> Text that fades in one word at a time, each word starting blurred. It is the streaming-text pattern from AI chat UIs.

```tsx
import { Reveal } from "@uiid/design-system";

<Reveal render={<p />}>Words fade and un-blur in sequence.</Reveal>;
```

`Reveal` is also exported from `@uiid/typography`. It is built on [`Text`](/typography/text.md). For streamed markdown or formatted text, use [`Markdown`](/markdown/markdown.md) with `reveal`. For animated numbers, use [`Number`](/typography/number.md).

## Examples

### Basic

Reveal splits its string into words and fades each one in on mount. Use it for a paragraph or a heading.

```tsx
export const Basic = () => <Reveal render={<p />}>{REVEAL_SAMPLE}</Reveal>;
```

### Timing and blur

`stagger` is the delay between one word starting and the next, `duration` is how long each word takes to fade in, and `blur` is the blur radius each word starts from. Higher values give a slower, softer reveal.

```tsx
export const SlowStagger = () => (
  <Reveal render={<p />} stagger={80} duration={700} blur={10}>
    Each word waits a little longer, drifts in a little softer.
  </Reveal>
);
```

### Styled

Any `Text` prop except `balance`, `nowrap` and `truncate` styles the reveal. `size`, `weight`, `family`, `shade`, `color`, `emphasis`, the spacing props and `render` all pass through.

```tsx
export const Styled = () => (
  <>
    <Reveal render={<p />} size={4} weight="bold">
      Ship the same interface, everywhere.
    </Reveal>
    <Reveal
      render={<p />}
      size={1}
      family="serif"
      emphasis="muted"
      stagger={60}
    >
      Tokens define the language. Components compose it.
    </Reveal>
  </>
);
```

### Streaming

Pass text that grows, such as an LLM response or a live transcript, and only the new words animate. Each word animates once and then stays put.

```tsx
<Reveal>{streamedText}</Reveal>
```

The stagger counts from the first new word, so each streamed chunk staggers on its own. The default `stagger` works for streams too.

### Replaying

To play the animation again, remount with a `key`.

```tsx
<Reveal key={run}>{text}</Reveal>
```

## Props

| Prop       | Type     | Default  | Description                                          |
| ---------- | -------- | -------- | ---------------------------------------------------- |
| `children` | `string` | required | The text to reveal. A string only, split into words. |
| `stagger`  | `number` | `30`     | The delay between each word's start, in ms.          |
| `duration` | `number` | `400`    | How long each word takes to fade in, in ms.          |
| `blur`     | `number` | `6`      | The blur radius each word starts from, in px.        |

Every other prop goes to [`Text`](/typography/text.md), except `balance`, `nowrap` and `truncate`, which Reveal does not take.

## Accessibility

- **It respects `prefers-reduced-motion`.** With reduced motion the words render at once, with no animation.
- **The content stays real text.** Each word is a text node in a plain inline span, so selection, find-in-page and screen readers see ordinary text.

## Gotchas

- Load `@uiid/tokens/globals.css`. The words are animated by the shared `[data-animate="reveal"]` rule in that stylesheet. Reveal has no other dependencies: the rule is one CSS keyframe that animates only `opacity` and `filter`, so wrapping, selection and line height stay native.
- `children` must be a string. To reveal formatted text, render it as markdown with [`Markdown`](/markdown/markdown.md)'s `reveal`.
- `Markdown` with `reveal` also paces streamed text, so it shows a whole word at a time and not in the bursts it arrives in.
- Words are keyed by index. When `children` grows, the words already mounted never animate again.
- `stagger` and `duration` apply to words as they mount. Changing either later only affects words added after the change. Words already on screen keep their timing.
- Reveal always wraps with `text-wrap: wrap`. `balance` re-breaks lines as words arrive and moves words already shown, so Reveal has no `balance` prop. Because it always wraps, it has no `nowrap` or `truncate` prop either.
