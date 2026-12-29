# Prose

> A wrapper that styles the HTML inside it: headings, paragraphs, lists, code, blockquotes and links. It is built for content rendered from markdown.

```tsx
import { Prose } from "@uiid/design-system";

<Prose>
  <h2>Release notes</h2>
  <p>
    Run <code>pnpm install</code> to update.
  </p>
</Prose>;
```

`Prose` is also exported from `@uiid/typography`. Use it for HTML that comes from MDX, a CMS or a rich-text editor, so you don't wrap every node in [`Text`](../text/README.md). Use `Text` when you are composing UI directly and want control over each element.

## Examples

### An article

Paragraphs, rules and inline `<em>` and `<strong>` are styled with no classes of your own. Sibling elements space themselves, so the rhythm between headings and body text comes with the wrapper.

<!-- example: Article -->

### Headings

`<h1>` to `<h6>` map to steps on the type scale, from step `5` for `<h1>` down to step `0` for `<h6>`. An `<h6>` is uppercase. `<h1>`, `<h2>` and `<h3>` are fluid, as [Text](../text/README.md)'s steps `3` to `6` are: they shrink where there is less room.

<!-- example: Headings -->

### A full document

A whole markdown document. Inline `<code>` gets a chip, a `<pre>` block gets a tinted background, and a `<blockquote>` gets a left rule.

<!-- example: Markdown -->

## Props

| Prop                                    | Type               | Default | Description                                      |
| --------------------------------------- | ------------------ | ------- | ------------------------------------------------ |
| `render`                                | `ReactElement`     | `<div>` | The element to render as, such as `<article />`. |
| `m`, `mx`, `my`, `mt`, `mr`, `mb`, `ml` | `number \| "auto"` | none    | Margin, in spacing units.                        |
| `p`, `px`, `py`, `pt`, `pr`, `pb`, `pl` | `number`           | none    | Padding, in spacing units.                       |

Every other prop goes to the rendered element, a `<div>` unless `render` says otherwise.

## Styling

Prose sets the body text to step `0` of the type scale in the sans family, in the foreground shade. Inside it:

| Element            | Style                                                                                         |
| ------------------ | --------------------------------------------------------------------------------------------- |
| `<h1>` to `<h4>`   | Type scale steps `5`, `4`, `3` and `2`, with balanced wrapping.                               |
| `<h5>`, `<h6>`     | Steps `1` and `0` at weight 600. `<h6>` is uppercase.                                         |
| `<a>`              | Inherits the text color, underlined. The underline goes away on hover.                        |
| `<strong>`, `<em>` | Weight 600, and italic.                                                                       |
| `<code>`           | A mono chip on `--shade-accent`.                                                              |
| `<pre>`            | A mono block on `--shade-surface` that scrolls sideways. A `<code>` inside it loses its chip. |
| `<ul>`, `<ol>`     | Disc and decimal markers, indented.                                                           |
| `<blockquote>`     | Italic, in `--shade-muted`, with a left rule.                                                 |
| `<hr>`             | A 1px rule in `--shade-accent`.                                                               |

## Gotchas

- Prose has no `gap` prop. Its children space themselves with margins. It is not a flex or grid container.
- The spacing between blocks and the heading sizes apply to direct children only. A heading or paragraph wrapped in another element keeps the inline styles, such as links and code, but not the rhythm.
- The first child has no top margin and the last child has no bottom margin, so Prose adds no stray space inside a card or a bubble.
- A `<div>` that is a direct child gets the same extra space above and below as a `<pre>` or a `<blockquote>`. This is for a block component rendered in place of a `<pre>`, such as a code block.
