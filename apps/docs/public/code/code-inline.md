# CodeInline

> Code inside running text, such as a command, a file name or an identifier. It is plain by default, and highlighted by [Shiki](https://shiki.style/) when you give it a language.

```tsx
import { CodeInline } from "@uiid/design-system";

<CodeInline>pnpm install</CodeInline>;
```

`CodeInline` is also exported from `@uiid/code`. For multi-line, read-only code, use [`CodeBlock`](/code/code-block.md).

## Examples

### Default

Without `language`, CodeInline renders its children as they are and never loads Shiki.

```tsx
export const Default = () => <CodeInline>pnpm add @uiid/code</CodeInline>;
```

### With a language

`language` colors a short expression. It takes the same names and aliases as [`CodeBlock`](/code/code-block.md). The plain text shows until the highlighted markup is ready, and highlighting changes colors only, so the box does not move when it lands.

```tsx
export const WithLanguage = () => (
  <CodeInline language="typescript">const x: number = 42;</CodeInline>
);
```

### In text

Inline code takes its size from the surrounding text and wraps with it.

```tsx
export const InText = () => (
  <Stack gap={4}>
    <Text>
      Run <CodeInline>pnpm install</CodeInline> to install dependencies.
    </Text>
    <Text>
      The <CodeInline language="typescript">useState</CodeInline> hook holds
      component state.
    </Text>
    <Text>
      Set <CodeInline language="bash">NODE_ENV=production</CodeInline> for
      production builds.
    </Text>
  </Stack>
);
```

## Props

| Prop       | Type           | Default | Description                                                               |
| ---------- | -------------- | ------- | ------------------------------------------------------------------------- |
| `language` | `CodeLanguage` | none    | The language to highlight as. Unset, the code is plain.                   |
| `html`     | `string`       | none    | Shiki output highlighted ahead of time. Only read when `language` is set. |
| `children` | `ReactNode`    | none    | The code. Only a plain string is highlighted.                             |

Every other prop goes to the `<code>` element, except `dangerouslySetInnerHTML`, which CodeInline sets itself.

## Server rendering

Pass Shiki's output as `html`, with `language` set, to skip the client highlighter. Shiki is never loaded, no theme or grammar is fetched and nothing is highlighted in the browser.

`html` keeps only the markup inside Shiki's `<code>` element, whatever wraps it. Markup with no `<code>` element renders the plain children instead.

## Styling

- **Wrapping.** Inline code wraps with the text around it: at its spaces, and anywhere inside a run too long for its line. A long command or path never widens the page or a table cell. A snippet with no spaces moves to the next line whole when it fits there. One with spaces can break at a space near the end of a line, as the words around it do.
- **Size.** It takes its size from the surrounding text, so it scales with a heading.
- **Inside a link.** It inherits the link's color and underline while keeping its own surface.

| Slot          | Element          |
| ------------- | ---------------- |
| `code-inline` | `<code>` element |

## Accessibility

- **A link around highlighted code must keep its underline.** Highlighted tokens keep their own colors inside a link, so color alone no longer marks it as a link.

## Gotchas

- `html` is rendered as HTML without sanitizing. Pass only your own highlighter's output, never untrusted HTML.
- `html` is ignored without `language`.
- Children that are not a string, such as `<b>x</b>`, render as given, unhighlighted.
- Without `language`, no highlighter, theme or grammar is fetched and nothing is highlighted on the client.
