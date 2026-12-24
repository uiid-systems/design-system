# Markdown

> Renders a markdown string as plain HTML elements inside [`Prose`](../typography/prose.md). It keeps rendering cleanly while the string is still arriving, so it suits a model's streamed reply.

```tsx
import { Markdown } from "@uiid/design-system";

<Markdown streaming={status === "streaming"}>{message.text}</Markdown>;
```

`Markdown` is also exported from `@uiid/markdown`. It is the renderer behind `@uiid/ai`'s message responses, reasoning and tool output, and it stands on its own for any markdown you need to show. When you already have HTML or JSX, use [`Prose`](../typography/prose.md) directly.

Use Markdown when you want to:

- Show a model's response as it streams, without a half-typed `**` or `[link](` flashing on screen.
- Get `Prose`'s typography scale and rhythm for headings, lists, code and quotes without wrapping anything yourself.
- Render markdown you did not write. Raw HTML in the source shows as text, and a `javascript:` link loses its href.

## Examples

### Basic

Pass the markdown source as a string child. Headings, lists, code and quotes take `Prose`'s styles.

```tsx
export const Basic = () => <Markdown>{RESPONSE}</Markdown>;
```

### While streaming

`streaming` holds back syntax whose closing delimiter has not arrived yet, so a half-typed `**` or `[link](` never shows. Turn it off once the text is complete.

```tsx
export const Streaming = ({ reveal = false }: { reveal?: boolean }) => {
  const [length, setLength] = useState(0);
  const done = length >= RESPONSE.length;

  useEffect(() => {
    const id = setTimeout(
      () => setLength(done ? 0 : length + 3),
      done ? 2000 : 40,
    );
    return () => clearTimeout(id);
  }, [length, done]);

  return (
    <Markdown streaming={!done} reveal={reveal}>
      {RESPONSE.slice(0, length)}
    </Markdown>
  );
};
```

### Word reveal

Add `reveal` and each word fades and un-blurs in as it arrives, with the same motion as [`Reveal`](../typography/reveal.md).

```tsx
export const StreamingReveal = () => <Streaming reveal />;

const ExternalLink = (props: ComponentPropsWithoutRef<"a">) => (
  <a {...props} target="_blank" rel="noopener noreferrer" />
);

const externalLinks: MarkdownOverrides = { a: ExternalLink };

const NARROW_TABLE = `| Package | Version | Size |
| --- | --- | ---: |
| tokens | 0.10.0 | 4.2 kB |
| typography | 0.10.0 | 11.8 kB |
| markdown | 0.10.0 | 23.1 kB |`;

const WIDE_TABLE = `| Sales region | Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| North America | 128,400 | 131,950 | 140,210 | 138,700 | 145,020 | 151,380 | 149,900 | 152,640 | 158,110 | 161,470 | 166,830 | 174,200 | 1,798,810 |
| Europe | 98,120 | 101,440 | 99,870 | 104,310 | 108,650 | 111,020 | 109,540 | 113,880 | 116,210 | 119,760 | 122,390 | 127,940 | 1,333,130 |
| Asia Pacific | 87,560 | 90,230 | 94,810 | 97,440 | 101,160 | 104,720 | 108,390 | 111,050 | 115,630 | 118,270 | 121,940 | 129,580 | 1,280,780 |`;
```

### Pipe tables

A pipe table gets a rule under each row and keeps its column alignment. A table wider than its container scrolls sideways inside its own wrapper.

```tsx
export const Tables = () => (
  <Markdown>
    {`A narrow table:\n\n${NARROW_TABLE}\n\nA wide one scrolls sideways:\n\n${WIDE_TABLE}`}
  </Markdown>
);
```

### Link override

`overrides.a` renders every link with your own component. This one opens each link in a new tab. Define the object and its components once, outside render.

```tsx
export const ExternalLinks = () => (
  <Markdown overrides={externalLinks}>
    {"Read [the docs](https://example.com) before you start."}
  </Markdown>
);
```

## Props

| Prop        | Type                | Default  | Description                                                                        |
| ----------- | ------------------- | -------- | ---------------------------------------------------------------------------------- |
| `children`  | `string`            | required | The markdown source. It may be cut off anywhere while it streams.                  |
| `streaming` | `boolean`           | `false`  | Holds back unfinished syntax until its closing delimiter arrives.                  |
| `reveal`    | `boolean`           | `false`  | While `streaming`, fades each word in as it arrives. Makes it a client component.  |
| `overrides` | `MarkdownOverrides` | none     | Your own components for links (`a`), images (`img`) and code blocks (`codeBlock`). |

Every other prop goes to the [`Prose`](../typography/prose.md) root.

### MarkdownOverrides

| Key         | Receives                                         | Replaces                                                            |
| ----------- | ------------------------------------------------ | ------------------------------------------------------------------- |
| `a`         | The `<a>` element's props                        | Every link, including autolinks, reference links and footnote links |
| `img`       | The `<img>` element's props, with `src` optional | Every image                                                         |
| `codeBlock` | `MarkdownCodeBlockProps`                         | A whole code block, `<pre>` included                                |

### MarkdownCodeBlockProps

| Prop       | Type     | Description                                                                                              |
| ---------- | -------- | -------------------------------------------------------------------------------------------------------- |
| `code`     | `string` | The block's text, as written. Raw HTML in it is never parsed.                                            |
| `language` | `string` | The first word of the fence's info string (`ts` for ` ```ts title=a.ts `), or absent when there is none. |

## Streaming

With `streaming`, syntax whose closer has not arrived yet is held back and not shown raw:

| Tail of the text                      | Rendered as                                 |
| ------------------------------------- | ------------------------------------------- |
| `**bold wor`, `*ital`, `~~gone`       | Plain text, styled once the closer lands    |
| `` `pnpm bui ``                       | Nothing until the closing backtick lands    |
| `[the docs](https://exa`              | `the docs`, linked once `)` lands           |
| A table header before its divider row | Nothing until the table has a data row      |
| An open code fence                    | A code block that grows as the code arrives |
| A partial list item, heading or quote | The element, with the text so far           |

Nothing the reader has already seen disappears, because held-back syntax was never shown.

Turn `streaming` off once the message is complete. Set it from the status you already have: `status === "streaming"` for a chat message, or the in-progress flag of a reasoning step or tool call.

While `streaming`, and with `reveal` until the last word has faded in, headings drop `Prose`'s `text-wrap: balance`. Balancing re-breaks lines as words arrive and moves words the reader has already seen. Once the text settles its headings balance again, which can re-break their lines once.

### How words reveal

```tsx
<Markdown streaming={status === "streaming"} reveal>
  {message.text}
</Markdown>
```

- **Pace.** Words are shown a whole word at a time at an even pace, not in the bursts they arrive in, about 250ms behind the stream. A burst speeds the pace up, to 40 words a second at most, so a reply that lands in one chunk still reads as it reveals and does not flash past. Only when that speed would leave it more than about a second behind does it go faster, so a stream quicker than 40 words a second stays about a second behind and does not fall further and further back.
- **Unfinished words wait.** The unfinished word at the end waits until it is complete, so a word split across two chunks reveals whole.
- **A word animates once.** When its closing `**` or `)` lands and the word moves into a `<strong>` or link, it does not fade in again, and one that was still fading carries on from where it was.
- **Code.** Inline code reveals as one piece. Code blocks are not animated.
- **When streaming stops.** Words animate only while text is arriving. When `streaming` turns off, the words not shown yet go out at the same pace and fade in like the rest. Once the last fade has finished, the per-word spans are dropped and the text renders as it would without `reveal`.
- **Text without spaces.** Text with no spaces between words, like Chinese or Japanese, or a long URL, reveals as one piece.

## Links and images

Markdown from a model is untrusted, so the app decides which links stay clickable and whether images load. Pass components for `a` and `img`. Each gets the element's props, with dangerous schemes already dropped (see [Security](#security)).

```tsx
import { Markdown, type MarkdownOverrides } from "@uiid/design-system";
import type { ComponentPropsWithoutRef } from "react";

const ExternalLink = (props: ComponentPropsWithoutRef<"a">) => (
  <a {...props} target="_blank" rel="noopener noreferrer" />
);

// The object and its components once, outside render, so links don't remount.
const overrides: MarkdownOverrides = { a: ExternalLink };

<Markdown overrides={overrides}>{message.text}</Markdown>;
```

Dropping schemes is a blocklist. Before an override reuses a URL anywhere a browser navigates, such as an `href` built from an image's `src` or a `window.open` call, allowlist the scheme: check that `new URL(url, location.href).protocol` is `http:` or `https:`, plus `mailto:` for links.

Overrides work with `streaming` and `reveal`. Words inside a link fade in as they would anywhere else.

## Tables

A pipe table gets a rule under each row, cell padding, a heavier header row and tabular numerals, with no outer box, vertical lines or striping. A column's alignment from the divider row (`:---:`, `---:`) is kept.

- **Scrolling.** Each table sits in a `<div>` sized to it. A table wider than its container scrolls sideways inside that wrapper and does not widen the page. The `<table>` itself keeps its table display, so its semantics hold in every browser.
- **Wrapping.** Cells never break a word, even inside a container that breaks long words anywhere, such as `MessageContent`, so a wide table scrolls and does not split its numbers. Header cells don't wrap at all: a multi-word header stays on one line, so a wide table starts to scroll sooner and its headers never break onto two lines. Body cells still wrap at spaces.
- **Scope.** These styles belong to `Markdown`, not `Prose`. A `<table>` you render inside `Prose` yourself is left alone, since HTML tables are sometimes layout.

## Code blocks

A code block renders as a plain `<pre><code>` styled by `Prose`. To render it with a component of your own, such as a highlighted, copyable block, pass `overrides.codeBlock`. It replaces the whole block, `<pre>` included, and gets [`MarkdownCodeBlockProps`](#markdowncodeblockprops), not element props.

```tsx
import {
  CodeBlock,
  Markdown,
  type MarkdownCodeBlockProps,
  type MarkdownOverrides,
} from "@uiid/design-system";

// Once, outside render, so the block keeps its instance as the text grows.
const ModelCodeBlock = ({ code, language }: MarkdownCodeBlockProps) => (
  <CodeBlock code={code} language={language ?? "text"} notations={false} />
);

const overrides: MarkdownOverrides = { codeBlock: ModelCodeBlock };

<Markdown streaming={status === "streaming"} overrides={overrides}>
  {message.text}
</Markdown>;
```

- **Why `language ?? "text"`.** A bare [`CodeBlock`](../code/code-block.md) colors a fence with no language as TypeScript.
- **Why `notations={false}`.** Model text is untrusted. With notations on, a line ending in `// [!code --]` shows as removed while the copy button still copies it.
- **No header bar.** Add `hideLanguageIcon` for no header bar above the code.
- **`language` is not checked.** It is the fence as the model wrote it, and is not checked against any list. Only use it for lookup, such as picking a highlighter grammar, and fall back to plain text for a name you do not know.
- **Streaming.** While `streaming`, an open fence renders through the override from its first line, and the same instance receives the text as it grows. It does not remount per chunk, and it stays mounted when the closing fence lands and when `streaming` turns off. The backticks of a closing fence that is still arriving are held back, so they never show as a line of code that vanishes a chunk later.
- **Reveal.** `reveal` does not animate code. The block's text appears as it arrives, with or without the override, and the words after it reveal as they would otherwise.
- **Indented and inline code.** Indented code blocks render through the override too, with no `language`. Inline code does not.

## Security

- **Raw HTML parsing is always off.** Any tag in the source renders as literal text, so a `<meta>` refresh, a `<form>`, a `<base>`, a stylesheet `<link>` or an `onerror` handler never reaches the DOM. Nothing is injected with `dangerouslySetInnerHTML`.
- **Dangerous URLs are dropped.** Links and images go through `markdown-to-jsx`'s URL sanitizer, which drops `javascript:`, `vbscript:` and non-image `data:` URLs, including entity-encoded and uppercase forms. A dropped URL arrives at your override as no `href` or `src` at all.
- **Split schemes are caught too.** `Markdown` also runs the sanitizer on the URL with control characters and spaces removed, because browsers strip tabs and newlines before reading a scheme. `![x](java&#9;script:alert(1))` decodes to `java<tab>script:`, which the default check misses.
- **The sanitizer cannot be replaced** through `Markdown`.
- **This is a blocklist, not proof a URL is safe to reuse.** An override that moves a URL somewhere a browser navigates should allowlist its scheme first, as in [Links and images](#links-and-images). One that reads a URL from anywhere other than its props bypasses all of this.

## Styling

Parsing is [`markdown-to-jsx`](https://github.com/quantizor/markdown-to-jsx) and styling is `Prose`. Markdown's own stylesheet, `@uiid/markdown/globals.css`, is included in `@uiid/design-system/globals.css`. It styles tables and the focus ring on tables and code blocks, and changes how streaming text wraps. `reveal`'s word animation is a shared rule in `@uiid/tokens/globals.css`.

Block elements render as direct children of the `Prose` root, with no wrapper in between, so `Prose`'s sibling spacing applies. The one exception is a table, which sits in its scroller. A one-line string renders as a paragraph.

The root carries `data-slot="markdown"`.

## Accessibility

- **Tables and code blocks are tab stops.** The table's wrapper and each plain code block are focusable groups, named "Table" and "Code block", and both show the focus ring. Safari leaves a scroll container out of the tab order, so a keyboard user could not otherwise reach one that scrolls.
- **Every one is a tab stop,** including ones that fit and do not scroll.
- **They are groups, not regions,** so a long transcript does not fill the landmark list.
- **A `codeBlock` override decides its own focus,** since it replaces the `<pre>`.

## Gotchas

Read these before you swap Markdown in for another renderer.

### What it parses

- Raw HTML always renders as text, with no prop to turn that off. An occasional `<br>` or `<sub>` a model writes shows up literally. A line ending in two spaces still breaks, since that is markdown, not HTML.
- Markdown is CommonMark plus GFM. Pipe tables, `~~strikethrough~~`, task lists, bare-URL autolinks and footnotes parse. Anything beyond that, such as math, grid tables or custom containers, renders as text.
- Strikethrough, task lists, footnotes and images are unstyled. `Prose` has no rules for them yet, so they render with browser defaults.
- Only links, images and code blocks can be overridden. Headings, inline code and every other element are `Prose`'s.
- Ids repeat. Each heading gets an `id` from its text, and each footnote one from its label (`[^1]` becomes `id="1"`), so a transcript of many messages can hold duplicates.

### Finished and partial text

- `streaming` must be off on finished text. Left on, a stray backtick or `[` the model never closed hides everything after it.
- A code span appears whole on its closing backtick, and a table appears once its first data row arrives. Neither appears character by character.

### Rendering

- `reveal` makes it a client component, which records when each word first appeared. Plain `Markdown` has no hooks and renders in a server component.
- `Markdown` is wrapped in `memo`. A finished message keeps its compiled output while the transcript around it re-renders, and only the message whose text is changing recompiles.
- The memo needs stable props. A new `overrides` object or `render` element each render means `Markdown` recompiles every time. Define the object and its components once, outside render: a new component each render remounts every link, image and code block.
- Inside a flex row, the item holding `Markdown` needs `min-width: 0` for a wide table to start scrolling, as `Message` already sets.
- `@uiid/markdown` does not depend on `@uiid/code`, so a highlighted code block is something you wire up through `overrides.codeBlock`.
