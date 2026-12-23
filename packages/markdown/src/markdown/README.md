# Markdown

> Renders a markdown string as plain HTML elements inside [`Prose`](../../../typography/src/prose/README.md), and keeps rendering cleanly while that string is still arriving. It is the renderer behind `@uiid/ai`'s message responses, reasoning and tool output, and stands on its own for any markdown you need to show. Parsing is [`markdown-to-jsx`](https://github.com/quantizor/markdown-to-jsx); styling is `Prose`, and `reveal`'s word animation is a shared rule in `@uiid/tokens/globals.css`. Its own stylesheet, `@uiid/markdown/globals.css` (included in `@uiid/design-system/globals.css`), styles tables and the focus ring on tables and code blocks, and changes how streaming text wraps.

Use Markdown when you want to:

- Show a model's response as it streams, without a half-typed `**` or `[link](` flashing on screen
- Get `Prose`'s typography scale and rhythm for headings, lists, code and quotes without wrapping anything yourself
- Render markdown you did not write: raw HTML in the source shows as text, and a `javascript:` link loses its href

Reach for `Prose` directly when you already have HTML or JSX.

## Limitations

Read these before you swap it in for another renderer:

- **Raw HTML always renders as text**, with no prop to turn that off. An occasional `<br>` or `<sub>` a model writes shows up literally. A line ending in two spaces still breaks, since that is markdown, not HTML.
- **Markdown is CommonMark plus GFM.** Pipe tables, `~~strikethrough~~`, task lists, bare-URL autolinks and footnotes parse; anything beyond that, such as math, grid tables or custom containers, renders as text.
- **Strikethrough, task lists, footnotes and images are unstyled.** `Prose` has no rules for them yet, so they render with browser defaults.
- **Only links, images and code blocks can be overridden** (`overrides.a`, `overrides.img`, `overrides.codeBlock`). Headings, inline code and every other element are `Prose`'s.
- **Ids repeat.** Each heading gets an `id` from its text, and each footnote one from its label (`[^1]` becomes `id="1"`), so a transcript of many messages can hold duplicates.
- **`streaming` must be off on finished text.** Left on, a stray backtick or `[` the model never closed hides everything after it.
- **A code span appears whole** on its closing backtick, and a table appears once its first data row arrives, rather than character by character.
- **`reveal` makes it a client component.** Plain `Markdown` has no hooks and renders in a server component.
- **The memo needs stable props.** A new `overrides` object or `render` element each render means `Markdown` recompiles every time. Define the object and its components once, outside render: a new component each render remounts every link, image and code block.

## Usage

```tsx
import { Markdown } from "@uiid/markdown";

<Markdown streaming={status === "streaming"}>{message.text}</Markdown>;
```

## Props

All [`Prose`](../../../typography/src/prose/README.md) props, plus:

| Prop        | Type                | Default | Description                                                                                   |
| ----------- | ------------------- | ------- | --------------------------------------------------------------------------------------------- |
| `children`  | `string`            | —       | Markdown source. It may be cut off anywhere while it streams                                  |
| `streaming` | `boolean`           | `false` | Hold back unfinished syntax until its closing delimiter arrives (see below)                   |
| `reveal`    | `boolean`           | `false` | While `streaming`, fade each word in as it arrives (see below)                                |
| `overrides` | `MarkdownOverrides` | —       | Your own components for links (`a`), images (`img`) and code blocks (`codeBlock`) (see below) |

## Streaming

With `streaming`, syntax whose closer has not arrived yet is held back rather than shown raw:

| Tail of the text                      | Rendered as                                 |
| ------------------------------------- | ------------------------------------------- |
| `**bold wor`, `*ital`, `~~gone`       | Plain text, styled once the closer lands    |
| `` `pnpm bui ``                       | Nothing until the closing backtick lands    |
| `[the docs](https://exa`              | `the docs`, linked once `)` lands           |
| A table header before its divider row | Nothing until the table has a data row      |
| An open code fence                    | A code block that grows as the code arrives |
| A partial list item, heading or quote | The element, with the text so far           |

Nothing the reader has already seen disappears, because held-back syntax was never shown.

While `streaming`, and with `reveal` until the last word has faded in, text wraps with `text-wrap: wrap` instead of `Prose`'s `pretty`, and headings drop `balance`. Both re-break lines as words arrive, moving words the reader has already seen. Once the text settles it wraps as `Prose` does, which can re-break its lines once.

Turn `streaming` off once the message is complete (see [Limitations](#limitations)). Set it from the status you already have: `status === "streaming"` for a chat message, or the in-progress flag of a reasoning step or tool call.

### Word reveal

Add `reveal` and each word fades and un-blurs in as it arrives, with the same motion as [`Reveal`](../../../typography/src/reveal/README.md):

```tsx
<Markdown streaming={status === "streaming"} reveal>
  {message.text}
</Markdown>
```

- Words are shown a whole word at a time at an even pace, not in the bursts they arrive in, about 250ms behind the stream. A burst speeds the pace up, to 40 words a second at most, so a reply that lands in one chunk still reads as it reveals rather than flashing past. Only when that speed would leave it more than about a second behind does it go faster, so a stream quicker than 40 words a second stays about a second behind instead of falling further and further back. The unfinished word at the end waits until it is complete, so a word split across two chunks reveals whole.
- A word animates once. When its closing `**` or `)` lands and the word moves into a `<strong>` or link, it does not fade in again, and one that was still fading carries on from where it was.
- Inline code reveals as one piece. Code blocks are not animated.
- Words animate only while text is arriving. When `streaming` turns off, the words not shown yet go out at the same pace and fade in like the rest. Once the last fade has finished, the per-word spans are dropped and the text renders as it would without `reveal`.
- Text with no spaces between words, like Chinese or Japanese, or a long URL, reveals as one piece.

## Links and images

Markdown from a model is untrusted, so the app decides which links stay clickable and whether images load. Pass components for `a` and `img`; each gets the element's props, with dangerous schemes already dropped (see [Security](#security)). That is a blocklist, so before an override reuses a URL anywhere a browser navigates, such as an `href` built from an image's `src` or a `window.open` call, allowlist the scheme: check that `new URL(url, location.href).protocol` is `http:` or `https:`, plus `mailto:` for links. The `a` override renders every link, including autolinks, reference links and footnote links.

```tsx
import { Markdown, type MarkdownOverrides } from "@uiid/markdown";
import type { ComponentPropsWithoutRef } from "react";

const ExternalLink = (props: ComponentPropsWithoutRef<"a">) => (
  <a {...props} target="_blank" rel="noopener noreferrer" />
);

// The object and its components once, outside render, so links don't remount.
const overrides: MarkdownOverrides = { a: ExternalLink };

<Markdown overrides={overrides}>{message.text}</Markdown>;
```

Overrides work with `streaming` and `reveal`: words inside a link fade in as they would anywhere else.

## Tables

A pipe table gets a rule under each row, cell padding, a heavier header row and tabular numerals, with no outer box, vertical lines or striping. A column's alignment from the divider row (`:---:`, `---:`) is kept. Each table sits in a `<div>` sized to it, and a table wider than its container scrolls sideways inside that wrapper rather than widening the page. The `<table>` itself keeps its table display, so its semantics hold in every browser. Cells never break a word, even inside a container that breaks long words anywhere, such as `MessageContent`, so a wide table scrolls rather than splitting its numbers. Header cells don't wrap at all: a multi-word header stays on one line, so a wide table starts to scroll sooner rather than breaking its headers onto two lines first. Body cells still wrap at spaces. Inside a flex row, the item holding `Markdown` needs `min-width: 0` for the scroll to start, as `Message` already sets.

These styles belong to `Markdown`, not `Prose`: a `<table>` you render inside `Prose` yourself is left alone, since HTML tables are sometimes layout.

The table's wrapper and each plain code block are focusable groups, named "Table" and "Code block" (groups rather than regions, so a long transcript does not fill the landmark list), because Safari leaves a scroll container out of the tab order, so a keyboard user could not otherwise reach one that scrolls. Both show the focus ring. Every table and code block is a tab stop, including ones that fit and do not scroll. A `codeBlock` override replaces the `<pre>`, so it decides its own focus.

## Code blocks

A code block renders as a plain `<pre><code>` styled by `Prose`. To render it with a component of your own, such as a highlighted, copyable block, pass `overrides.codeBlock`. It replaces the whole block, `<pre>` included, and gets `MarkdownCodeBlockProps` rather than element props:

| Prop       | Type     | Description                                                                                             |
| ---------- | -------- | ------------------------------------------------------------------------------------------------------- |
| `code`     | `string` | The block's text, as written. Raw HTML in it is never parsed                                            |
| `language` | `string` | The first word of the fence's info string (`ts` for ` ```ts title=a.ts `), or absent when there is none |

```tsx
import { CodeBlock } from "@uiid/code";
import {
  Markdown,
  type MarkdownCodeBlockProps,
  type MarkdownOverrides,
} from "@uiid/markdown";

// Once, outside render, so the block keeps its instance as the text grows.
const ModelCodeBlock = ({ code, language }: MarkdownCodeBlockProps) => (
  <CodeBlock code={code} language={language ?? "text"} notations={false} />
);

const overrides: MarkdownOverrides = { codeBlock: ModelCodeBlock };

<Markdown streaming={status === "streaming"} overrides={overrides}>
  {message.text}
</Markdown>;
```

- `@uiid/markdown` does not depend on `@uiid/code`. The wrapper sets `language ?? "text"` because a bare `CodeBlock` colors a fence with no language as TypeScript, and `notations={false}` because model text is untrusted: with notations on, a line ending in `// [!code --]` shows as removed while the copy button still copies it. Add `hideLanguageIcon` for no header bar above the code.
- `language` is the fence as the model wrote it. It is not checked against any list, so only use it for lookup, such as picking a highlighter grammar, and fall back to plain text for a name you do not know.
- While `streaming`, an open fence renders through the override from its first line, and the same instance receives the text as it grows: it does not remount per chunk, and it stays mounted when the closing fence lands and when `streaming` turns off. The backticks of a closing fence that is still arriving are held back, so they never show as a line of code that vanishes a chunk later.
- `reveal` does not animate code: the block's text appears as it arrives, with or without the override, and the words after it reveal as they would otherwise.
- Indented code blocks render through the override too, with no `language`. Inline code does not.

## Security

Raw HTML parsing is always off: any tag in the source renders as literal text, so a `<meta>` refresh, a `<form>`, a `<base>`, a stylesheet `<link>` or an `onerror` handler never reaches the DOM. Links and images go through `markdown-to-jsx`'s URL sanitizer, which drops `javascript:`, `vbscript:` and non-image `data:` URLs, including entity-encoded and uppercase forms. `Markdown` also runs it on the URL with control characters and spaces removed, because browsers strip tabs and newlines before reading a scheme: `![x](java&#9;script:alert(1))` decodes to `java<tab>script:`, which the default check misses. A dropped URL arrives at your override as no `href` or `src` at all. The sanitizer cannot be replaced through `Markdown`. Nothing is injected with `dangerouslySetInnerHTML`.

This is a blocklist, not proof a URL is safe to reuse. An override that moves a URL somewhere a browser navigates should allowlist its scheme first, as above, and one that reads a URL from anywhere other than its props bypasses all of this.

## Notes

- Block elements render as direct children of the `Prose` root, with no wrapper in between, so `Prose`'s sibling spacing applies. The one exception is a table, which sits in its scroller (see [Tables](#tables)). A one-line string renders as a paragraph.
- `Markdown` is wrapped in `memo`, so a finished message keeps its compiled output while the transcript around it re-renders, and only the message whose text is changing recompiles. With `reveal` it renders a client component that records when each word first appeared.
