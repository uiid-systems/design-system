# CodeEditor

> An editable code field with syntax highlighting by [Shiki](https://shiki.style/). It looks like a CodeBlock, with the same frame and header, and you type straight into it.

```tsx
import { CodeEditor } from "@uiid/design-system";

<CodeEditor defaultValue="const x = 1;" language="typescript" />;
```

`CodeEditor` is also exported from `@uiid/code`. For code that is only read, use [`CodeBlock`](/code/code-block.md). For code inside a sentence, use [`CodeInline`](/code/code-inline.md).

## Examples

### Default

`defaultValue` sets the starting code and the editor keeps the value itself. `language` picks the highlighting and defaults to `typescript`. With no filename there is no header bar, and the copy button floats in the top-right corner.

```tsx
export const Default = () => <CodeEditor defaultValue={SAMPLE} />;
```

### With a filename

`filename` draws the header bar and labels the editor. The bar stays while the value is empty.

```tsx
export const WithFilename = () => (
  <CodeEditor defaultValue={SAMPLE} filename="greet.ts" />
);
```

### Languages

`language` takes a bundled language, an alias, or any other name, which renders as plain code. It only picks the highlighting. The header shows no language icon unless you ask for one with `HeaderProps={{ language: "python" }}`.

```tsx
export const Languages = () => (
  <Stack gap={4}>
    <CodeEditor
      defaultValue={`{\n  "name": "@uiid/code"\n}`}
      language="json"
      filename="package.json"
    />
    <CodeEditor
      defaultValue={`def greet(name):\n    return f"Hello, {name}!"`}
      language="python"
      filename="greet.py"
    />
  </Stack>
);
```

### Line numbers

`showLineNumbers` numbers each line in a gutter.

```tsx
export const LineNumbers = () => (
  <CodeEditor defaultValue={SAMPLE} showLineNumbers />
);
```

### Placeholder

`placeholder` shows while the editor is empty. `copyable={false}` removes the copy button. With it on, the button is still left out while the value is empty, and appears once there is something to copy.

```tsx
export const Placeholder = () => (
  <CodeEditor placeholder="Write some TypeScript…" copyable={false} />
);
```

### Read-only

`readOnly` keeps the code selectable but not editable, and dashes the frame's border. `disabled` dims the whole frame.

```tsx
export const ReadOnly = () => (
  <CodeEditor defaultValue={SAMPLE} filename="greet.ts" readOnly />
);
```

### Controlled

Pass `value` and `onValueChange` to hold the code in your own state.

```tsx
export const Controlled = () => {
  const [value, setValue] = React.useState(SAMPLE);
  return (
    <Stack gap={2}>
      <CodeEditor value={value} onValueChange={setValue} filename="greet.ts" />
      <Text size={-1} emphasis="muted">
        {value.length} characters
      </Text>
    </Stack>
  );
};
```

## Props

| Prop              | Type                      | Default        | Description                                                                  |
| ----------------- | ------------------------- | -------------- | ---------------------------------------------------------------------------- |
| `value`           | `string`                  | none           | The code (controlled).                                                       |
| `defaultValue`    | `string`                  | `""`           | The starting code (uncontrolled).                                            |
| `onValueChange`   | `(value: string) => void` | none           | Fires when the code changes.                                                 |
| `language`        | `CodeLanguage`            | `"typescript"` | The language to highlight as.                                                |
| `showLineNumbers` | `boolean`                 | `false`        | Numbers each line.                                                           |
| `readOnly`        | `boolean`                 | `false`        | Makes the editor read-only.                                                  |
| `disabled`        | `boolean`                 | `false`        | Disables the editor.                                                         |
| `placeholder`     | `string`                  | none           | Text shown while the editor is empty.                                        |
| `rows`            | `number`                  | none           | The most rows to show before the editor scrolls. Unset, it grows.            |
| `filename`        | `string`                  | none           | A filename for the header bar.                                               |
| `copyable`        | `boolean`                 | `true`         | Shows the copy button.                                                       |
| `HeaderProps`     | object                    | none           | Props for the header: `CodeBlockHeaderProps`, less the keys CodeEditor sets. |
| `CopyButtonProps` | object                    | none           | Props for the copy button: `CodeBlockCopyButtonProps`, less `code`.          |
| `TextareaProps`   | `CodeEditorTextareaProps` | none           | Props for the `<textarea>`, including `ref`, `name`, `id` and `aria-*`.      |

Every other prop goes to the root [`Stack`](/layout/stack.md).

`CodeLanguage` is `BundledLanguage | (string & {})`, where `BundledLanguage` is `"javascript" | "typescript" | "jsx" | "tsx" | "json" | "css" | "html" | "bash" | "markdown" | "python"`. Aliases (`js`, `ts`, `sh`, `shell`, `zsh`, `py`, `md`) resolve to a bundled language. Any other name renders as plain, uncolored code.

## Header

The header follows CodeBlock's rule. A bar is drawn when there is a `filename`, a `HeaderProps.language` icon or `HeaderProps.children`, including while the value is empty. With none of them there is no bar, and the copy button floats in the top-right corner over the code. It is out of the flow, so the textarea never moves as the button comes and goes.

`HeaderProps` takes the header's own layout and element props. `filename`, `copyable`, the copied code (the editor's value) and `CopyButtonProps` are set on CodeEditor, so passing one through `HeaderProps` is a type error. The wrap and fullscreen keys are left out too, since the editor has neither button. At runtime CodeEditor's value wins, for `filename` only when it is set.

`HeaderProps.language` shows a language icon in the header. It is independent of the top-level `language`, which only picks the highlighting.

## The textarea

`TextareaProps` reaches the `<textarea>` itself, so it is where `name`, `id`, `ref`, `onBlur` and `aria-*` go:

```tsx
<CodeEditor
  TextareaProps={{ "aria-label": "Request body", name: "body", ref }}
/>
```

`value`, `defaultValue`, `readOnly`, `disabled` and `placeholder` stay top-level props. An `onChange` or `onScroll` in `TextareaProps` runs after the editor's own handler.

## Styling

The editor has CodeBlock's frame: the same border, radius and editor-theme surface, with the same header, padding, line-number gutter and typography. A block and an editor stacked together line up.

The code stays on the editor theme's surface in every state, since the token colours are tuned for it. Focus on the textarea draws the focus ring around the frame. Read-only dashes the frame's border and disabled dims the whole frame. The root carries `data-readonly` and `data-disabled` for each.

| Slot                    | Element                   |
| ----------------------- | ------------------------- |
| `code-editor`           | Root container            |
| `code-editor-highlight` | Highlighted code backdrop |
| `code-editor-textarea`  | Textarea overlay          |

## How it works

The editor is a transparent `<textarea>` laid over syntax-highlighted code with the `Layer` component:

```
┌─ CodeEditor (Stack) ─────────────────┐
│ ┌─ CodeBlockHeader ────────────────┐ │
│ │ filename.tsx          [Copy]     │ │
│ └──────────────────────────────────┘ │
│ ┌─ Layer (CSS Grid overlay) ───────┐ │
│ │ ┌─ Highlighted HTML (backdrop) ─┐ │ │
│ │ │ const x = 1;                  │ │ │
│ │ └───────────────────────────────┘ │ │
│ │ ┌─ Textarea (transparent) ──────┐ │ │
│ │ │ [user edits here]             │ │ │
│ │ └───────────────────────────────┘ │ │
│ └──────────────────────────────────┘ │
└──────────────────────────────────────┘
```

The textarea's own text is transparent, so the backdrop must always hold exactly the textarea's text. A highlight lands one pass after the value changes. Until it does, every line whose text the last highlight already paints keeps that highlight, and only a changed or new line is painted as plain text. The backdrop carries `data-pending` meanwhile. So a typed or pasted character shows in the frame it is typed, the rest of the code keeps its colours, and the caret never sits over different text.

Line endings are worked in LF, as the textarea holds them, so a value with CRLF endings highlights too.

With `rows` the layer is capped at that many lines and scrolls as one, so the textarea never scrolls on its own. Without it the editor grows with its content.

## Accessibility

- **The textarea has a default name.** It is "Code editor", or "{filename} code editor" when `filename` is set, unless `TextareaProps` carries an `aria-label` or `aria-labelledby`.
- **A top-level `aria-label` or `ref` lands on the root container,** not the textarea. Put them in `TextareaProps`.
- **A visible label does not replace the default name on its own.** The default applies whenever you pass neither `aria-label` nor `aria-labelledby`, including when a native `<label htmlFor>` or a `Field` label is present, because `aria-label` outranks both. A `Field` label also points at a generated id the textarea never receives, so wrapping the editor in `<Field label>` does not name it. Point the textarea at the label's id instead:

  ```tsx
  <label id="body-label">Request body</label>
  <CodeEditor TextareaProps={{ "aria-labelledby": "body-label" }} />

  // Inside a Field, give its label the id
  <Field label="Request body" LabelProps={{ id: "body-label" }}>
    <CodeEditor TextareaProps={{ "aria-labelledby": "body-label" }} />
  </Field>
  ```

- **To name it with `<label htmlFor>`,** pass the matching `id` and drop the default: `TextareaProps={{ id: "body", "aria-label": undefined }}`.
- **Read-only is conveyed by the native attribute.** The dashed border is a visual cue only. Assistive technology reads the textarea's native `readonly`, so no `aria-readonly` is needed.

## Gotchas

- Notation comments such as `// [!code ++]` stay in the code as typed. They are not turned into diff or highlight lines as CodeBlock does.
- With a floating copy button, every line of the editor keeps the button's width clear, since a textarea cannot pad its first line alone. Beside a CodeBlock, the editor's later lines wrap one button's width sooner.
- A read-only editor skips `TextareaProps.onChange` as well as `onValueChange`.
