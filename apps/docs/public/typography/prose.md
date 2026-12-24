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

`Prose` is also exported from `@uiid/typography`. Use it for HTML that comes from MDX, a CMS or a rich-text editor, so you don't wrap every node in [`Text`](/typography/text.md). Use `Text` when you are composing UI directly and want control over each element.

## Examples

### An article

Paragraphs, rules and inline `<em>` and `<strong>` are styled with no classes of your own. Sibling elements space themselves, so the rhythm between headings and body text comes with the wrapper.

```tsx
export const Article = () => (
  <Prose>
    <h2>Typography is the bones of an interface</h2>
    <p>
      A scale that breathes well at every size is more than aesthetics — it is
      what lets a complex application feel calm. Linear's calm comes from
      restraint; Notion's clarity comes from density paired with rhythm; shadcn
      borrows both.
    </p>
    <p>
      The shape of the scale matters less than the ratios <em>between</em>{" "}
      sizes. A few tuned steps will always beat a long ladder of nearly-equal
      values.
    </p>
    <hr />
    <p>
      The same rule applies to weight:{" "}
      <strong>each step should feel deliberate</strong>, not algorithmic.
    </p>
  </Prose>
);
```

### Headings

`<h1>` to `<h6>` map to steps on the type scale, from step `5` for `<h1>` down to step `0` for `<h6>`. An `<h6>` is uppercase.

```tsx
export const Headings = () => (
  <Prose>
    <h1>Heading 1 — Display</h1>
    <h2>Heading 2 — Page title</h2>
    <h3>Heading 3 — Section</h3>
    <h4>Heading 4 — Subsection</h4>
    <h5>Heading 5 — Block title</h5>
    <h6>Heading 6 — Eyebrow</h6>
  </Prose>
);
```

### A full document

A whole markdown document. Inline `<code>` gets a chip, a `<pre>` block gets a tinted background, and a `<blockquote>` gets a left rule.

```tsx
export const Markdown = () => (
  <Prose>
    <h1>UIID Design System</h1>
    <p>
      A registry-first design system built with React 19, TypeScript, and Base
      UI. Components are the implementation. The registry is the interface.
    </p>
    <p>
      For the full vision and architectural decisions, see{" "}
      <a href="#">docs/VISION.md</a>.
    </p>
    <hr />
    <h2>Three Layers</h2>
    <h3>Tokens</h3>
    <p>
      Platform-aligned design values — color, spacing, typography — defined as
      structured data and compiled to CSS custom properties. The source format
      is W3C Design Tokens spec-aligned JSON, making it adaptable without
      changing the source.
    </p>
    <h3>Registry</h3>
    <p>
      A machine-readable description of every component: props, types, defaults,
      slots, and usage guidance. The registry is what keeps documentation
      accurate, gives LLMs correct knowledge of the system, and powers the
      blocks app. It's also what an MCP server exposes to external tools.
    </p>
    <h3>Blocks</h3>
    <p>
      Named UI compositions — login forms, settings panels, pricing cards —
      built from registry-validated components. Blocks prevent the composition
      drift that happens when the same patterns get assembled independently
      across products and teams.
    </p>
    <hr />
    <h2>Packages</h2>
    <h3>Component Libraries</h3>
    <ul>
      <li>
        <code>@uiid/buttons</code> — Button, CloseButton, CopyButton,
        ToggleButton
      </li>
      <li>
        <code>@uiid/cards</code> — Card components
      </li>
      <li>
        <code>@uiid/forms</code> — Input, Select, Checkbox, Radio, Switch,
        Slider, and more
      </li>
      <li>
        <code>@uiid/layout</code> — Stack, Group, Box, Container, Separator
      </li>
      <li>
        <code>@uiid/overlays</code> — Dialog, Drawer, Popover, Tooltip
      </li>
      <li>
        <code>@uiid/typography</code> — Text and heading components
      </li>
    </ul>
    <h3>Foundation</h3>
    <ul>
      <li>
        <code>@uiid/tokens</code> — Design tokens (JSON → CSS)
      </li>
      <li>
        <code>@uiid/icons</code> — Icon components (Lucide)
      </li>
      <li>
        <code>@uiid/utils</code> — Shared utilities (<code>cx</code>,{" "}
        <code>cva</code>, <code>renderWithProps</code>)
      </li>
    </ul>
    <hr />
    <h2>Getting Started</h2>
    <h3>Just the components</h3>
    <pre>
      <code>{`pnpm add @uiid/buttons @uiid/layout @uiid/tokens`}</code>
    </pre>
    <pre>
      <code>{`import { Button } from "@uiid/buttons";
import { Stack } from "@uiid/layout";
import "@uiid/tokens/globals.css";

function App() {
  return (
    <Stack gap={4}>
      <Button>Save changes</Button>
      <Button variant="subtle">Cancel</Button>
    </Stack>
  );
}`}</code>
    </pre>
    <h3>The full system</h3>
    <pre>
      <code>{`pnpm install
pnpm run build
pnpm run storybook`}</code>
    </pre>
    <hr />
    <h2>Development</h2>
    <p>
      Build a single package by passing the <code>--filter</code> flag to Turbo:
    </p>
    <pre>
      <code>{`pnpm run build --filter=@uiid/buttons`}</code>
    </pre>
    <h3>Bundle size</h3>
    <p>
      All packages have size budgets enforced by <a href="#">size-limit</a>.
      Sizes are measured as minified + brotli with all dependencies included.
    </p>
    <blockquote>
      A pre-push hook runs <code>pnpm size</code> automatically. If any package
      exceeds its budget, the push is blocked. Bypass with{" "}
      <code>git push --no-verify</code> in emergencies.
    </blockquote>
    <h3>Architecture</h3>
    <ul>
      <li>
        <strong>Monorepo</strong>: pnpm workspaces + Turbo
      </li>
      <li>
        <strong>Build</strong>: Vite 7
      </li>
      <li>
        <strong>Styling</strong>: CSS Modules with design tokens
      </li>
      <li>
        <strong>Primitives</strong>: <a href="#">Base UI</a> for accessible
        components
      </li>
      <li>
        <strong>Testing</strong>: Vitest + Testing Library
      </li>
    </ul>
    <h2>License</h2>
    <p>MIT</p>
  </Prose>
);
```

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
