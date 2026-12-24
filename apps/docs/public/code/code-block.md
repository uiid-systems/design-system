# CodeBlock

> Read-only code with syntax highlighting by [Shiki](https://shiki.style/). It has a header with a language icon and filename, buttons to copy, wrap and open fullscreen, and it can collapse long code behind a "Show more" toggle.

```tsx
import { CodeBlock } from "@uiid/design-system";

<CodeBlock code={source} language="tsx" filename="counter.tsx" />;
```

`CodeBlock` is also exported from `@uiid/code`. For code inside a sentence, use [`CodeInline`](/code/code-inline.md). For code the reader can edit, use [`CodeEditor`](/code/code-editor.md), which has the same header.

## Examples

### Default

Pass the source as `code`. `language` picks the grammar and defaults to `typescript`. With a known language and no filename, the header is a short bar holding the language icon and the copy button.

```tsx
export const Default = () => <CodeBlock code={SAMPLE} language="tsx" />;
```

### With a filename

`filename` labels the block in the header bar. A long filename truncates with an ellipsis, and the buttons never shrink or wrap.

```tsx
export const WithFilename = () => (
  <CodeBlock code={SAMPLE} language="tsx" filename="counter.tsx" />
);
```

### Languages

`language` takes a bundled language, an alias (`ts`, `js`, `sh`, `shell`, `zsh`, `py`, `md`) or any other name. A name that is not bundled renders as plain code, and `text` is the one to pass for plain code on purpose.

```tsx
export const Languages = () => (
  <Stack gap={4}>
    <CodeBlock
      code={`echo "Installing"\npnpm install`}
      language="bash"
      filename="setup.sh"
    />
    <CodeBlock
      code={`{\n  "name": "@uiid/code"\n}`}
      language="json"
      filename="package.json"
    />
    <CodeBlock
      code={`.button {\n  color: red;\n}`}
      language="css"
      filename="styles.css"
    />
    <CodeBlock code={`Plain text has no colors.`} language="text" />
  </Stack>
);
```

### Line numbers

`showLineNumbers` numbers each line.

```tsx
export const LineNumbers = () => (
  <CodeBlock code={SAMPLE} language="tsx" showLineNumbers />
);
```

### Highlighted lines

`highlightLines` marks the lines you list. Line numbers start at 1.

```tsx
export const HighlightLines = () => (
  <CodeBlock
    code={SAMPLE}
    language="tsx"
    showLineNumbers
    highlightLines={[4, 7]}
  />
);
```

### Header buttons

Only the copy button renders by default. Turn it off with `copyable={false}`, and opt in to the others with `wrappable` and `fullscreenable`. A button that is off is not rendered at all, and the copy button is also left out while `code` is empty.

```tsx
export const HeaderActions = () => (
  <Stack gap={4}>
    <CodeBlock code={SAMPLE} filename="copy-only.tsx" />
    <CodeBlock
      code={SAMPLE}
      filename="all-actions.tsx"
      wrappable
      fullscreenable
    />
    <CodeBlock code={SAMPLE} filename="no-actions.tsx" copyable={false} />
  </Stack>
);
```

### Line wrap

`wrappable` adds a toggle that soft-wraps long lines. Without it, a long line scrolls sideways. `defaultWrap` starts the block wrapped.

```tsx
export const Wrap = () => (
  <Stack gap={4}>
    <CodeBlock code={LONG_LINE} filename="scroll.ts" wrappable />
    <CodeBlock code={LONG_LINE} filename="wrap.ts" wrappable defaultWrap />
  </Stack>
);
```

### Collapsed rows

`rows` caps the block at that many rows and adds a "Show more" toggle. The toggle appears only when the code overflows its rows. `defaultExpanded` starts it open, and `expandLabel` and `collapseLabel` replace the English text.

```tsx
export const Collapsed = () => (
  <CodeBlock code={LONG_SAMPLE} filename="long-file.ts" rows={8} />
);
```

### Controlled

Wrap, expanded and fullscreen can each be held in your own state. Set `wrap`, `expanded` or `fullscreen` and the block shows that value until you pass a new one. See [Controlled state](#controlled-state).

```tsx
export const Controlled = () => {
  const [wrap, setWrap] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  return (
    <Stack gap={3}>
      <Group gap={2}>
        <Button size="small" variant="subtle" onClick={() => setWrap(!wrap)}>
          {wrap ? "Unwrap lines" : "Wrap lines"}
        </Button>
        <Button
          size="small"
          variant="subtle"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Collapse" : "Expand"}
        </Button>
        <Button
          size="small"
          variant="subtle"
          onClick={() => setFullscreen(true)}
        >
          Open fullscreen
        </Button>
      </Group>
      <CodeBlock
        code={`${LONG_LINE}\n${LONG_SAMPLE}`}
        filename="controlled.ts"
        rows={8}
        wrappable
        fullscreenable
        wrap={wrap}
        onWrapChange={setWrap}
        expanded={expanded}
        onExpandedChange={setExpanded}
        fullscreen={fullscreen}
        onFullscreenChange={setFullscreen}
      />
    </Stack>
  );
};
```

### Built from parts

The header and the code are exported as parts, for a block of your own. You hold the wrap state and the highlighting. See [Composition](#composition).

```tsx
export const Composed = () => {
  const [wrap, setWrap] = useState(false);
  const { html } = useHighlight(SAMPLE, "tsx");

  return (
    <Stack w="full" b={1}>
      <CodeBlockHeader
        filename="counter.tsx"
        language="tsx"
        code={SAMPLE}
        wrappable
        wrap={wrap}
        onWrapChange={setWrap}
      />
      <CodeBlockContent html={html || undefined} code={SAMPLE} wrap={wrap} />
    </Stack>
  );
};
```

## Props

| Prop                    | Type                             | Default        | Description                                                                      |
| ----------------------- | -------------------------------- | -------------- | -------------------------------------------------------------------------------- |
| `code`                  | `string`                         | required       | The code to show. The copy button copies it exactly.                             |
| `language`              | `CodeLanguage`                   | `"typescript"` | A bundled language, an alias, or any other name, which renders as plain code.    |
| `filename`              | `string`                         | none           | A filename for the header bar.                                                   |
| `hideLanguageIcon`      | `boolean`                        | `false`        | Leaves the icon out of the header. `language` still picks the grammar.           |
| `showLineNumbers`       | `boolean`                        | `false`        | Numbers each line.                                                               |
| `highlightLines`        | `number[]`                       | none           | Lines to mark, 1-indexed.                                                        |
| `notations`             | `boolean`                        | `true`         | `false` renders notation comments such as `// [!code --]` as written.            |
| `copyable`              | `boolean`                        | `true`         | Renders the copy button.                                                         |
| `wrappable`             | `boolean`                        | `false`        | Renders the line-wrap toggle.                                                    |
| `fullscreenable`        | `boolean`                        | `false`        | Renders the fullscreen toggle and mounts the fullscreen dialog.                  |
| `rows`                  | `number`                         | none           | The most rows to show before the code collapses behind "Show more".              |
| `expanded`              | `boolean`                        | none           | Whether the block is expanded past its `rows` (controlled).                      |
| `defaultExpanded`       | `boolean`                        | `false`        | The starting expanded state (uncontrolled).                                      |
| `onExpandedChange`      | `(expanded: boolean) => void`    | none           | Fires with the next state when the "Show more" toggle is pressed.                |
| `expandLabel`           | `ReactNode`                      | `"Show more"`  | The toggle's text while collapsed.                                               |
| `collapseLabel`         | `ReactNode`                      | `"Show less"`  | The toggle's text while expanded.                                                |
| `wrap`                  | `boolean`                        | none           | Whether long lines soft-wrap (controlled).                                       |
| `defaultWrap`           | `boolean`                        | `false`        | The starting wrap state (uncontrolled).                                          |
| `onWrapChange`          | `(wrap: boolean) => void`        | none           | Fires with the next state when the wrap toggle is pressed.                       |
| `fullscreen`            | `boolean`                        | none           | Whether the fullscreen view is open (controlled). Needs `fullscreenable`.        |
| `onFullscreenChange`    | `(fullscreen: boolean) => void`  | none           | Fires with the next state when fullscreen is entered or left.                    |
| `finalFocus`            | `DialogPopupProps["finalFocus"]` | none           | Where focus goes when the fullscreen view closes. See [Fullscreen](#fullscreen). |
| `onCopy`                | `(code: string) => void`         | none           | Fires after the code is copied.                                                  |
| `html`                  | `string`                         | none           | Markup highlighted ahead of time. See [Server rendering](#server-rendering).     |
| `HeaderProps`           | object                           | none           | Props for the header. See [Slot props](#slot-props).                             |
| `LanguageIconProps`     | object                           | none           | Props for the language icon.                                                     |
| `CopyButtonProps`       | object                           | none           | Props for the copy button.                                                       |
| `WrapButtonProps`       | object                           | none           | Props for the wrap toggle.                                                       |
| `FullscreenButtonProps` | object                           | none           | Props for the fullscreen toggle.                                                 |
| `ContentProps`          | object                           | none           | Props for the highlighted code, inline and fullscreen.                           |
| `ExpandToggleProps`     | object                           | none           | Props for the "Show more" toggle.                                                |

Every other prop goes to the root `<div>`.

### Parts

These are exported for composing a block of your own.

| Part                        | What it is                                                    |
| --------------------------- | ------------------------------------------------------------- |
| `CodeBlockHeader`           | The header bar: language icon, filename and the buttons.      |
| `CodeBlockCopyButton`       | The copy button. Takes `code` and `onCopy`.                   |
| `CodeBlockWrapButton`       | The line-wrap toggle. Takes `pressed` and `onPressedChange`.  |
| `CodeBlockFullscreenButton` | The fullscreen toggle. Takes `pressed` and `onPressedChange`. |
| `CodeBlockExpandToggle`     | The "Show more" / "Show less" button.                         |
| `CodeBlockContent`          | The scrolling box that holds the highlighted code.            |
| `LanguageIcon`              | The icon for a `language`.                                    |

### CodeBlockHeader

| Prop                    | Type                            | Default | Description                                        |
| ----------------------- | ------------------------------- | ------- | -------------------------------------------------- |
| `filename`              | `string`                        | none    | The filename to show.                              |
| `language`              | `CodeLanguage`                  | none    | The language whose icon shows before the filename. |
| `copyable`              | `boolean`                       | `true`  | Shows the copy button.                             |
| `code`                  | `string`                        | `""`    | The code the copy button copies.                   |
| `wrappable`             | `boolean`                       | `false` | Renders a wrap toggle.                             |
| `wrap`                  | `boolean`                       | none    | The wrap state (controlled).                       |
| `defaultWrap`           | `boolean`                       | `false` | The starting wrap state (uncontrolled).            |
| `onWrapChange`          | `(wrap: boolean) => void`       | none    | Fires when the wrap toggle is pressed.             |
| `fullscreenable`        | `boolean`                       | `false` | Renders a fullscreen toggle.                       |
| `fullscreen`            | `boolean`                       | none    | The fullscreen state (controlled).                 |
| `onFullscreenChange`    | `(fullscreen: boolean) => void` | none    | Fires when the fullscreen toggle is pressed.       |
| `LanguageIconProps`     | object                          | none    | Props for the language icon.                       |
| `CopyButtonProps`       | object                          | none    | Props for the copy button.                         |
| `WrapButtonProps`       | object                          | none    | Props for the wrap toggle.                         |
| `FullscreenButtonProps` | object                          | none    | Props for the fullscreen toggle.                   |

Every other prop goes to the header's [`Group`](/layout/group.md).

### CodeBlockContent

| Prop              | Type      | Default | Description                                            |
| ----------------- | --------- | ------- | ------------------------------------------------------ |
| `html`            | `string`  | none    | Highlighted markup from `highlight` or `useHighlight`. |
| `code`            | `string`  | none    | The raw code, shown until `html` is ready.             |
| `showLineNumbers` | `boolean` | `false` | Numbers each line.                                     |
| `wrap`            | `boolean` | `false` | Soft-wraps long lines instead of scrolling sideways.   |

Every other prop goes to the content's [`Stack`](/layout/stack.md).

### CodeBlockExpandToggle

| Prop               | Type                          | Default       | Description                                                  |
| ------------------ | ----------------------------- | ------------- | ------------------------------------------------------------ |
| `expanded`         | `boolean`                     | none          | Picks the label and sets `aria-expanded` to match.           |
| `onExpandedChange` | `(expanded: boolean) => void` | none          | Fires with the opposite state when the toggle is pressed.    |
| `expandLabel`      | `ReactNode`                   | `"Show more"` | The text while collapsed. Pass text, or add an `aria-label`. |
| `collapseLabel`    | `ReactNode`                   | `"Show less"` | The text while expanded. Pass text, or add an `aria-label`.  |

Every other prop goes to the underlying [`Button`](/buttons/button.md). An `onClick` that calls `event.preventDefault()` skips the change.

## Header

The header bar renders from its content: a `filename`, a `language` that has an icon, or `HeaderProps.children`. `hideLanguageIcon` leaves the icon out while `language` still picks the grammar, so a block with a known language and no filename gets no bar, as in a chat reply.

With none of them there is no bar. The buttons float in the top-right corner over the code and are always visible. With no bar and no buttons, nothing is rendered above the code.

Floating buttons keep the end of the first line clear. In fullscreen, where the code scrolls vertically, every line keeps that space clear, since any line can pass beneath them. A wrapped line breaks before the buttons. See [Gotchas](#gotchas) for where the code can still run under them.

## Collapsing

While `rows` caps the code, the code area clips at that height and does not scroll, so "Show more" is the one way to see the rest. The collapsed area ends on its last row, which fades into the code's background. The toggle runs the full width of the frame's bottom edge directly beneath it, and is muted until hovered or focused. Long unwrapped lines still scroll sideways.

When the code fits in its `rows`, there is no toggle and no fade, and nothing is clipped.

## Notation comments

Comments such as `// [!code ++]`, `// [!code --]` and `// [!code highlight]` turn their line into a diff or highlighted line, and are left out of the display. Pass `notations={false}` to render them as written.

Turn them off for text you did not write, such as a model's reply. A stray `// [!code --]` there would show a line as removed while the copy button still copies it.

## Server rendering

Highlighting runs on the client, so the raw code shows until Shiki's output is ready. To render highlighted code on the server, highlight ahead of time and pass the result as `html`:

```tsx
import { CodeBlock, highlight } from "@uiid/design-system";

const html = await highlight(code, "typescript");

<CodeBlock code={code} html={html} />;
```

- Pass `highlight` the same `language` as the block. Left out, it falls back to `typescript`, the same default CodeBlock uses, so the two still match.
- With `html`, CodeBlock skips the client highlighter. Shiki is never loaded, no theme or grammar is fetched and nothing is highlighted in the browser.
- `code` is still required alongside `html`, because the copy button copies it.
- With `html`, the `notations` prop has no effect. Pass `{ notations: false }` to `highlight()` instead.
- Pass `highlight` the same `code` as the block, and pass `html` as `highlight` returns it. See [Gotchas](#gotchas).

## Controlled state

Wrap, expanded and fullscreen can each be left to CodeBlock or held by you.

- **Uncontrolled.** Leave `wrap`, `expanded` or `fullscreen` unset and CodeBlock keeps that state itself, starting from `defaultWrap` and `defaultExpanded`. Fullscreen has no uncontrolled default and always starts closed. To open it on mount, control it with `fullscreen` starting at `true`.
- **Controlled.** Set one and the block shows that value and nothing else. The wrap toggle, the "Show more" toggle, the fullscreen toggle, Escape and the backdrop only ask for a change through `onWrapChange`, `onExpandedChange` and `onFullscreenChange`. The view stays as it is until you pass the new value.
- **Callbacks.** Each callback fires once per action with the state asked for, whether or not the state is controlled.
- **Precedence.** A controlled value wins over its `default*` prop. A prop switched from set to unset falls back to the state CodeBlock kept, which started from that `default*`.

```tsx
const [fullscreen, setFullscreen] = useState(false);

<CodeBlock
  code={code}
  fullscreenable
  fullscreen={fullscreen}
  onFullscreenChange={setFullscreen}
/>;
```

`fullscreen` needs `fullscreenable`. Without it no fullscreen view is mounted, so `fullscreen={true}` opens nothing.

`expanded` matters only while `rows` caps the code. Without `rows` nothing collapses and it has no effect. With `rows` and code that fits, there is no toggle, every row shows either way, and `data-expanded` follows the value.

## Fullscreen

Fullscreen opens a modal UIID Dialog: an unstyled `size="full"` `DialogPopup` holding a second copy of the block. It fills the dialog viewport inside its padding, up to 1100px wide and centred, and the code scrolls inside it under the header. Escape or the backdrop closes it. Without `fullscreenable` no dialog is mounted.

The inline block stays mounted underneath, so its copy state and "Show more" state are kept. Wrap is shared between the two. The copy gets `className` but no other root props, so a root `id`, `ref` or handler is not duplicated. It gets the slot props (`HeaderProps`, `CopyButtonProps` and the rest) without their `id` and `ref`.

Closing returns focus in this order:

- **Your code moved focus outside the view,** such as in `onFullscreenChange`. Closing leaves it there.
- **A control had focus when the view opened.** Focus returns to it: the fullscreen toggle, or your own button when a controlled `fullscreen` was opened from outside.
- **A menu item opened it.** Focus returns to the button that opened the menu, unless the menu has its own `aria-label`, which hides that button's link to it.
- **Nothing had focus.** Focus goes to the block's fullscreen toggle. This happens when the view opened on mount, from a shortcut pressed with nothing focused, when the element that had focus has since been removed, or in Safari, which does not focus a clicked button (inside a Dialog or a scroll area it focuses that instead).

To return focus to your own control in Safari, pass `finalFocus`. It takes what the Dialog popup's `finalFocus` takes (a ref, `true`, `false` or a function) and goes to it unchanged. It replaces the toggle fallback, so a target that is gone or disabled when the view closes leaves focus where Base UI puts it, not on the toggle.

## Slot props

Slot props reach the parts inside CodeBlock. Each one leaves out what CodeBlock sets itself, so passing one of those is a type error, and CodeBlock's value wins at runtime too.

| Slot prop               | Reaches                                     | Takes                                                              | Set on CodeBlock instead                                                                                                                    |
| ----------------------- | ------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `HeaderProps`           | The header                                  | Layout and element props, such as `gap`, `className` or `children` | `filename`, `language`, `copyable`, `wrappable`, `fullscreenable`, the wrap and fullscreen state, `code` and the four button and icon slots |
| `LanguageIconProps`     | The language icon                           | Its icon props                                                     | `language`                                                                                                                                  |
| `CopyButtonProps`       | The copy button                             | Its button props                                                   | `code`, `onCopy`                                                                                                                            |
| `WrapButtonProps`       | The wrap toggle                             | Its toggle button props                                            | `pressed`, `defaultPressed`, `onPressedChange`                                                                                              |
| `FullscreenButtonProps` | The fullscreen toggle                       | Its toggle button props                                            | `pressed`, `defaultPressed`, `onPressedChange`                                                                                              |
| `ContentProps`          | The highlighted code, inline and fullscreen | Layout and element props, such as `className` or `p`               | `html`, `code`, `showLineNumbers`, `wrap`, `children`, `dangerouslySetInnerHTML`                                                            |
| `ExpandToggleProps`     | The "Show more" toggle                      | Its button props, such as `className` or `onClick`                 | `expanded`, `onExpandedChange`, `expandLabel`, `collapseLabel`, `aria-expanded`                                                             |

- For `filename` and `language` passed through `HeaderProps` untyped, CodeBlock's value wins only when CodeBlock's is set.
- A `children` or `dangerouslySetInnerHTML` that reaches `ContentProps` untyped is dropped.
- In fullscreen, every slot is applied without its `id` and `ref`.
- `onCopy` runs after a successful copy. If it throws, the error is logged to the console and the button still shows "Copied". A failed clipboard write runs no handler and shows no "Copied" state.
- A `CopyButtonProps.onClick` runs before the copy. Call `event.preventDefault()` in it to skip copying.

## Composition

A block built from the parts holds its own state and highlighting. `useHighlight` gives the `html`, and `Stack` lays the parts out:

```tsx
import {
  CodeBlockContent,
  CodeBlockHeader,
  Stack,
  useHighlight,
} from "@uiid/design-system";

const [wrap, setWrap] = useState(false);
const { html } = useHighlight(code, "tsx");

<Stack w="full" b={1}>
  <CodeBlockHeader
    filename="counter.tsx"
    language="tsx"
    code={code}
    wrappable
    wrap={wrap}
    onWrapChange={setWrap}
  />
  <CodeBlockContent html={html || undefined} code={code} wrap={wrap} />
</Stack>;
```

CodeBlock adds what the parts leave to you: highlighting (pass `CodeBlockContent` the `html` from `highlight`), the row cap and its toggle, the wrap and fullscreen state behind the toggles' `pressed` and `onPressedChange`, and the fullscreen dialog with its name and focus handling. The frame, the row cap and the scroll area around the code are not parts, so a composed block has CodeBlock's header and code but not its frame or collapse.

- **`CodeBlockHeader` on its own floats its buttons when it has no filename, icon or children.** They are `position: absolute` against the nearest positioned ancestor, and nothing keeps the code beside them clear. That reserve applies only inside CodeBlock and CodeEditor. Pass a `filename` or `children` for a bar.
- **`CodeBlockExpandToggle` is driven by `expanded`.** It shows `expandLabel` or `collapseLabel`, sets `aria-expanded` to match, and asks for the opposite state through `onExpandedChange`.
- **`CodeBlockContent` is the scrolling box and owns its tab stop.** See [Accessibility](#accessibility).
- **Streaming code shows less in a composed block.** While `code` streams in, CodeBlock shows the characters a highlight pass has not reached yet, uncolored, after its markup. `CodeBlockContent` on its own does not, so a composed block shows only what `html` covers until the next pass lands.

## Styling

The frame takes the editor theme's background, so the code, the frame and the plate behind floating buttons are one surface. The header bar and the toggle sit on the theme's own surface colour.

The row cap is written as one `--code-rows` custom property on the scroll area, which carries `data-collapsed` while it is capped.

| Slot                           | Element                                                                  |
| ------------------------------ | ------------------------------------------------------------------------ |
| `code-block`                   | Root container, and the fullscreen popup                                 |
| `code-block-header`            | Header bar, or the floating buttons' box                                 |
| `code-block-title`             | Language icon and filename in the bar                                    |
| `code-block-actions`           | The header's buttons                                                     |
| `code-block-copy-button`       | Copy button                                                              |
| `code-block-wrap-button`       | Line-wrap toggle                                                         |
| `code-block-fullscreen-button` | Fullscreen toggle                                                        |
| `language-icon`                | Language icon, when `language` has an icon and `hideLanguageIcon` is off |
| `code-block-scroll`            | Scroll area around the code                                              |
| `code-block-content`           | Highlighted code                                                         |
| `code-block-expand-toggle`     | "Show more" / "Show less" button                                         |
| `code-block-fullscreen`        | Fullscreen portal on the body                                            |
| `code-block-backdrop`          | Fullscreen backdrop, closes on click                                     |
| `code-block-error`             | Highlighting error message                                               |

The root carries each state attribute only while that state is on: `data-wrap` while lines wrap, and `data-expanded` only when `rows` is set and the block is expanded. `data-fullscreen` marks the fullscreen popup, not the inline root. The header carries `data-floating` when it has no bar and its buttons float.

## Accessibility

- **Overflowing code is a tab stop.** While the code overflows, sideways or (in fullscreen) downwards, the code itself takes focus so the arrow keys scroll it, with a focus ring drawn inside the frame. The tab stop follows the code as the block resizes, wraps or gets new code, and stays while focus is inside it.
- **The tab stop is a named `group`.** It is named by `filename`, or "Code" without one. An `aria-label` or `aria-labelledby` passed through `ContentProps` replaces that name. It is a group and not a region, so a page of code blocks adds no landmarks.
- **Code that fits is not a tab stop.** It has no role or name, since a name on a plain box is not allowed. On `CodeBlockContent`, `aria-label` (default "Code") and `aria-labelledby` apply only while the code overflows. The tab stop Shiki puts on its `<pre>` is removed either way.
- **Collapsed code is not a vertical tab stop.** While `rows` caps the code, the area clips and does not scroll. Long unwrapped lines still scroll sideways, so the code can still be a tab stop for that.
- **Fullscreen is a modal dialog.** It is named by `filename`, or "Code block" without one. Focus moves to the dialog, Tab reaches its controls and stays trapped inside, the page behind is hidden from assistive tech and its scroll is locked. Escape dismisses one layer at a time, so a CodeBlock inside a Dialog closes only its fullscreen view.
- **Each icon button names itself and has a tooltip.** The copy button's name changes to "Copied" after a copy. An `aria-label` of your own on the copy button replaces both names, so "Copied" is then never conveyed.
- **A truncated filename is not readable by everyone.** Its full text is kept as a native `title` tooltip, which only a mouse hover shows. Keyboard, touch and screen reader users can't read the full name that way.

## Gotchas

### Floating buttons

- An unwrapped line longer than the block scrolls beneath the floating buttons. Once any line overflows sideways, even a short line that reserves the space (the first, or every line in fullscreen) can sit under them.
- The reserved space fits the buttons at their default size. A `size` or text children passed through a button's slot props can overlap the code.

### Controlled fullscreen

- A controlled `fullscreen` must follow `onFullscreenChange(false)`. Escape, the backdrop and the exit button only ask, so a parent that ignores the request leaves a modal view nobody can leave by keyboard.

### Trailing newlines

- One trailing newline (LF or CRLF) ends the last line and does not add a blank one, so it is left out of the display. The copy button still copies `code` exactly.
- Server `html` highlighted from the same `code` drops the empty last line Shiki renders for it. Pass `highlight` the same `code` as the block. Markup from already trimmed code, with untrimmed `code`, would lose a real blank last line.

### Prerendered `html`

- Removing Shiki's tab stop reads the start of the markup. Pass `html` as `highlight` returns it, not wrapped in another element.

### Errors

- If highlighting fails, the block shows the plain code with the error message below it, so no line moves.
