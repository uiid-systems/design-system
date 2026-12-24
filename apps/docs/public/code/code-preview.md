# CodePreview

> A live example with its source beneath it, in one frame. The example renders in a canvas, and a "Show code" footer opens the code between the two.

```tsx
import { CodePreview } from "@uiid/design-system";

<CodePreview code={source} language="tsx">
  <Example />
</CodePreview>;
```

`CodePreview` is also exported from `@uiid/code`. Use it to show a rendered example and let readers open its source, as the docs site does for every component example. For code with no live example, use [`CodeBlock`](/code/code-block.md).

## Examples

### Default

`children` is the live example and `code` is its source. The code is closed until the reader presses the footer.

```tsx
export const Default = () => (
  <CodePreview code={SAMPLE} language="tsx">
    <Actions />
  </CodePreview>
);
```

### Open by default

`defaultOpen` starts with the code open. The copy button floats in the code's top-right corner, as on a CodeBlock. `copyable={false}` leaves it out.

```tsx
export const OpenByDefault = () => (
  <CodePreview code={SAMPLE} language="tsx" defaultOpen>
    <Actions />
  </CodePreview>
);
```

### Without code

With no `code`, or an empty string, there is no code and no footer. The component is a framed canvas.

```tsx
export const NoCode = () => (
  <CodePreview>
    <Actions />
  </CodePreview>
);
```

### Line numbers

`showLineNumbers` numbers the lines and `highlightLines` marks them (1-indexed), as on CodeBlock. A long file opens in full beneath the example.

```tsx
export const LongCode = () => (
  <CodePreview code={LONG_SAMPLE} showLineNumbers defaultOpen>
    <Text>A long file opens in full beneath the example.</Text>
  </CodePreview>
);

const STEPS = Array.from({ length: 12 }, (_, i) => `Step ${i + 1}`);
```

### Footer labels

`showLabel` and `hideLabel` replace the footer's "Show code" and "Hide code".

```tsx
export const Labels = () => (
  <CodePreview
    code={SAMPLE}
    language="tsx"
    showLabel="Source"
    hideLabel="Hide source"
  >
    <Actions />
  </CodePreview>
);

const Counter = () => {
  const [count, setCount] = useState(0);
  return (
    <Button variant="subtle" onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </Button>
  );
};
```

### Reset

`resettable` adds a reset button in the canvas's top-right corner. Pressing it remounts `children`, so load animations replay and any state inside the example returns to its start. It does not open or close the code.

```tsx
export const Resettable = () => (
  <CodePreview code={SAMPLE} language="tsx" resettable>
    <Stack gap={4} ax="center">
      <Reveal size={2}>Every word fades in when the example mounts</Reveal>
      <Counter />
    </Stack>
  </CodePreview>
);

const Broken = (): React.ReactNode => {
  throw new Error("This example throws while rendering.");
};
```

### A wide example

An example wider than the frame scrolls inside the canvas, starting at its start edge. The frame keeps its width, and the reset button stays in its corner while the example scrolls beneath it.

```tsx
export const WideChild = () => (
  <CodePreview code={SAMPLE} language="tsx" resettable>
    <Group gap={2}>
      {STEPS.map((step) => (
        <Button key={step} variant="subtle">
          {step}
        </Button>
      ))}
    </Group>
  </CodePreview>
);
```

### A tall example

A tall example grows the canvas, and the code stays beneath it.

```tsx
export const TallChild = () => (
  <CodePreview code={SAMPLE} language="tsx" resettable>
    <Stack gap={2} ax="stretch">
      {STEPS.map((step) => (
        <Button key={step} variant="subtle">
          {step}
        </Button>
      ))}
    </Stack>
  </CodePreview>
);
```

### An example that throws

An example that throws while rendering shows a short message in the canvas. The frame, the code and the footer still render, and with `resettable` on, reset tries the example again.

```tsx
const Broken = (): React.ReactNode => {
  throw new Error("This example throws while rendering.");
};

<CodePreview code={SAMPLE} language="tsx" resettable>
  <Broken />
</CodePreview>;
```

An error boundary only catches on the client, so an example that throws during server rendering still fails the page.

### Controlled

Set `open` to control the code panel. The footer then only asks for a change through `onOpenChange`.

```tsx
export const Controlled = () => {
  const [open, setOpen] = useState(false);

  return (
    <Stack gap={2} ax="stretch">
      <Text emphasis="muted">{open ? "Code shown" : "Code hidden"}</Text>
      <CodePreview
        code={SAMPLE}
        language="tsx"
        open={open}
        onOpenChange={setOpen}
      >
        <Actions />
      </CodePreview>
    </Stack>
  );
};
```

### Built from parts

The same preview from its exported parts. Unlike CodePreview, this highlights on mount and does not wait for the first open. See [Composition](#composition).

```tsx
export const Composed = () => {
  const { html } = useHighlight(SAMPLE, "tsx");

  return (
    <CodePreviewRoot>
      <CodePreviewCanvas>
        <Actions />
      </CodePreviewCanvas>
      <CodePreviewPanel>
        {/* No filename, so the copy button floats over the code. */}
        <CodeBlockHeader code={SAMPLE} />
        <CodeBlockContent code={SAMPLE} html={html || undefined} />
      </CodePreviewPanel>
      <CodePreviewTrigger />
    </CodePreviewRoot>
  );
};
```

## Props

| Prop               | Type                                    | Default        | Description                                                                 |
| ------------------ | --------------------------------------- | -------------- | --------------------------------------------------------------------------- |
| `children`         | `ReactNode`                             | none           | The live example.                                                           |
| `code`             | `string`                                | none           | The example's source. Without it, only the canvas renders.                  |
| `html`             | `string`                                | none           | Highlighted markup for `code`. See [Highlighting](#highlighting).           |
| `language`         | `CodeLanguage`                          | `"typescript"` | The language to highlight as, as on CodeBlock.                              |
| `showLineNumbers`  | `boolean`                               | `false`        | Numbers each line.                                                          |
| `highlightLines`   | `number[]`                              | none           | Lines to mark, 1-indexed.                                                   |
| `open`             | `boolean`                               | none           | Whether the code is open (controlled).                                      |
| `defaultOpen`      | `boolean`                               | `false`        | Whether the code starts open (uncontrolled).                                |
| `onOpenChange`     | `(open: boolean, eventDetails) => void` | none           | Fires with the next state and Base UI's event details, as on `Collapsible`. |
| `copyable`         | `boolean`                               | `true`         | Renders the copy button over the open code.                                 |
| `onCopy`           | `(code: string) => void`                | none           | Fires after the code is copied.                                             |
| `resettable`       | `boolean`                               | `false`        | Renders a reset button that remounts `children`.                            |
| `onReset`          | `() => void`                            | none           | Fires on each press of the reset button, before the example remounts.       |
| `showLabel`        | `ReactNode`                             | `"Show code"`  | The footer's text while the code is hidden.                                 |
| `hideLabel`        | `ReactNode`                             | `"Hide code"`  | The footer's text while the code is shown.                                  |
| `CanvasProps`      | object                                  | none           | Props for the canvas, a `Stack`, so it takes layout props.                  |
| `TriggerProps`     | object                                  | none           | Props for the footer toggle.                                                |
| `PanelProps`       | object                                  | none           | Props for the code panel.                                                   |
| `ResetButtonProps` | object                                  | none           | Props for the reset button.                                                 |
| `CopyButtonProps`  | object                                  | none           | Props for the floating copy button.                                         |
| `ContentProps`     | object                                  | none           | Props for the highlighted code.                                             |

Every other prop goes to the root frame, a `CollapsibleRoot`.

A slot leaves out what CodePreview sets itself. The footer's labels, the code, its highlighting, its line numbers, the reset button's `onClick` and the copy button's `code` and `onCopy` can only be set on CodePreview.

### Parts

| Part                     | What it is                                                                |
| ------------------------ | ------------------------------------------------------------------------- |
| `CodePreviewRoot`        | The CodeBlock frame. A `CollapsibleRoot` that opens and closes the panel. |
| `CodePreviewCanvas`      | The zone that holds the example. A `Stack`.                               |
| `CodePreviewPanel`       | The collapsible panel that holds the code.                                |
| `CodePreviewTrigger`     | The footer toggle. Takes `showLabel` and `hideLabel`.                     |
| `CodePreviewResetButton` | A small subtle icon button named "Reset preview".                         |

## Layout

The frame is a CodeBlock frame: its border, radius and code surface are CodeBlock's own. Top to bottom it holds the canvas, the code panel while it is open, and the footer toggle.

- **The canvas** has a surface of its own, a step from the page toward the theme's surface. The example and its source read as two zones of one object, with one rule between the canvas and what follows it.
- **The code panel** is a UIID `Collapsible` panel. The code inside it is `CodeBlockContent`, the same highlighted code a CodeBlock draws, with no second border or radius.
- **The footer** is CodeBlock's expand toggle, the "Show more" strip a CodeBlock with `rows` shows. It is full width with its text centred, muted until hover or focus, on the theme's surface, and its bottom corners follow the frame's.

### Width

The frame sizes to fit its widest zone, the code included, and never grows past its parent. An example wider than the frame scrolls inside the canvas, and a long line scrolls inside the code, so neither widens the frame. Inside a parent that sizes to fit, such as a `Card`, the frame stops at the width the parent has.

The code is mounted from the first render and stays mounted while closed. It sets the frame's width either way, so the frame keeps its width as the code opens and closes.

### Canvas

The canvas is at least 7.5rem tall, padding included, and grows with a taller example. The example is centred on both axes with `safe center`. One wider or taller than the canvas starts at the canvas's start edge instead, so scrolling reaches all of it.

Layout props reach the canvas through `CanvasProps`. `ax` and `ay` replace the centring, and `p` replaces the padding. `CanvasProps={{ ax: "start", p: 4, minh: 80 }}` aligns to the start, pads and lowers the minimum height to 80px.

## Highlighting

Without `html`, the code highlights on the client the first time the panel opens, and never if it stays closed. A page full of closed previews loads no highlighter. Until the highlight lands the code shows unhighlighted in the same layout, so nothing in the frame moves when it does.

Pass `html` from `highlight()` to render code highlighted ahead of time. Shiki is then never loaded on the client.

```tsx
import { CodePreview, highlight } from "@uiid/design-system";

const html = await highlight(source, "tsx");

<CodePreview code={source} html={html} language="tsx">
  <Example />
</CodePreview>;
```

## Open state

The panel is closed by default. `defaultOpen` starts it open. Set `open` to control it: the footer then only asks for a change through `onOpenChange`, which receives the next state and Base UI's event details, as on `Collapsible`.

The panel opens and closes with the `Collapsible` animation, and snaps under `prefers-reduced-motion`.

## Reset button

`resettable` is off by default, and while off the button is not in the DOM.

- **Look.** It is a small, square `subtle` button, so its fill and border set it apart from the example behind it. Its icon is muted until it is hovered or focused.
- **Position.** It is placed from the frame, not inside the canvas, so it stays in the corner while a wide example scrolls.
- **Room.** At the default padding the canvas keeps room for it above the example, and as much below so the example stays centred. The room counts toward the canvas's minimum height and does not add to it.
- **Remount.** Pressing it changes a `key` on a wrapper around `children`. It remounts the elements it was given and never calls `children`, which is the shape `children` take when a server component renders them.
- **Focus.** Focus ends on the button wherever it was, including inside a popover or dialog the example opened.
- **`onReset`** fires on each press, before the example remounts.

## Errors

An example that throws while rendering does not take the page down. The canvas shows "This example failed to render." in place of the example, and the frame, code and footer still render. With `resettable` on, reset is the retry. The message is fixed: the thrown error is not shown, and React reports it to the console by default.

## Composition

`CodePreviewRoot`, `CodePreviewCanvas`, `CodePreviewPanel`, `CodePreviewTrigger` and `CodePreviewResetButton` are exported for composition, and each carries its own look.

```tsx
const { html } = useHighlight(source, "tsx");

<CodePreviewRoot>
  <CodePreviewCanvas>
    <Example />
  </CodePreviewCanvas>
  <CodePreviewPanel>
    <CodeBlockHeader code={source} />
    <CodeBlockContent code={source} html={html || undefined} />
  </CodePreviewPanel>
  <CodePreviewTrigger />
</CodePreviewRoot>;
```

- Put a `CodeBlockHeader` with `code` and no filename in the panel to float the copy button over the code, and `CodeBlockContent` after it for the code.
- Pass `CodeBlockContent` the `html` from `useHighlight`, or from `highlight()` on the server, to color it. `useHighlight` here highlights on mount. CodePreview waits for the first open instead.
- The panel stays mounted while closed, as in CodePreview, and keeps the frame's width inside `CodePreviewRoot`.
- Composed, the reset button is only a subtle button in the flow. Placing it and remounting the example on its `onClick` are up to you.
- The canvas and the panel are sibling parts under one root, so a different arrangement of the same parts can be added later.

## Accessibility

- **The footer is a button.** Its `aria-expanded` follows the panel, and its `aria-controls` names the panel while it is open.
- **A closed panel is hidden.** It takes no height, and its content, the copy button included, is out of sight, out of the tab order, out of the accessibility tree and out of the browser's find-in-page.
- **The copy button is part of the code.** It is reachable only while the code is open, and it is never shown disabled.
- **The reset button is named "Reset preview".** Its string tooltip is its name, so a string `tooltip` through `ResetButtonProps` renames it to the text it shows. A tooltip that is not a string, or a shape that is not square or circle, would leave it unnamed, so it is named "Reset preview" then. An `aria-label` in `ResetButtonProps` renames it either way.
- **The error message is announced as a status.**

## Gotchas

- The canvas's minimum height is replaced by `minh` only, in pixels. An `h` smaller than 7.5rem on its own does not take the canvas below the minimum.
- A padding set through `CanvasProps` replaces the room kept for the reset button, so the example can sit under it.
- An example that opens a portal, such as a popover or a dialog, renders it outside the frame, so the frame's clip does not cut it off. Reset closes it, since the example that opened it remounts.
- A dialog's backdrop covers the reset button while the dialog is open. Close the dialog first, or, when it is not modal, reach reset from the keyboard.
- The copy button is left out while `code` is empty.
