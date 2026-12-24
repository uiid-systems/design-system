# Reasoning

> The collapsible "Thinking…" block above a model's reply. It is open while the reasoning streams, then closes on its own and keeps the text behind a label that says how long the model thought.

```tsx
import { Reasoning } from "@uiid/design-system";

<Reasoning duration={4}>{reasoningText}</Reasoning>;
```

`Reasoning` is also exported from `@uiid/ai`. It is one component built on the [`Collapsible`](../interactive/collapsible.md) parts, with a [`Shimmer`](../typography/shimmer.md) label and [`Markdown`](../markdown/markdown.md) inside. Put it above the reply inside a [`Message`](message.md).

## Examples

### Basic

A finished block. `children` is the reasoning text, as markdown. `duration` is how long the model thought, in whole seconds, and the label reads "Thought for 4 seconds". Press the label to open the text.

```tsx
export const Basic = ({
  children = STEPS,
  ...props
}: Partial<ReasoningProps>) => (
  <Reasoning duration={4} {...props}>
    {children}
  </Reasoning>
);
```

### Streaming

While `streaming` is on, the label shimmers "Thinking…" and the panel is open so the reader can watch. When it turns off, the label reads the measured time and the panel closes one second later.

```tsx
export const Streaming = () => {
  const [turn, setTurn] = useState(0);
  const [draft, setDraft] = useState("");
  const done = draft.length >= STEPS.length;

  useEffect(() => {
    const id = setTimeout(
      () => {
        if (done) {
          setTurn((n) => n + 1);
          setDraft("");
        } else {
          setDraft(STEPS.slice(0, draft.length + 3));
        }
      },
      done ? 4000 : 60,
    );
    return () => clearTimeout(id);
  }, [draft, done]);

  return (
    <Reasoning key={turn} streaming={!done}>
      {draft}
    </Reasoning>
  );
};
```

### In a message

Put the block above `MessageContent`, inside the same `Message`, and it lines up with the reply.

```tsx
export const InMessage = () => (
  <Message from="assistant">
    <Reasoning duration={3}>{STEPS}</Reasoning>
    <MessageContent>
      <MessageResponse>{REPLY}</MessageResponse>
    </MessageContent>
  </Message>
);
```

## Props

| Prop           | Type                                                       | Default     | Description                                                                              |
| -------------- | ---------------------------------------------------------- | ----------- | ---------------------------------------------------------------------------------------- |
| `children`     | `string`                                                   | required    | The reasoning text, as markdown. It may be cut off while it streams.                     |
| `streaming`    | `boolean`                                                  | `false`     | Whether the text is still arriving. Shimmers the label and opens the panel.              |
| `duration`     | `number`                                                   | measured    | How long the model thought, in whole seconds. Overrides the measured time.               |
| `label`        | `ReactNode \| ((state: ReasoningLabelState) => ReactNode)` | English     | The trigger's text. A function gets `{ streaming, duration }`. `null` keeps the default. |
| `overrides`    | `MarkdownOverrides`                                        | none        | Components for links, images and code blocks, passed to `Markdown`.                      |
| `open`         | `boolean`                                                  | none        | Controls the open state. The block then never opens or closes on its own.                |
| `defaultOpen`  | `boolean`                                                  | `streaming` | The starting open state. `false` keeps the block closed while it streams.                |
| `onOpenChange` | `(open, details) => void`                                  | none        | Called when the open state changes from a press on the trigger.                          |

Every other prop goes to the `Collapsible` root, which takes Base UI's `disabled` and the [`Stack`](../layout/stack.md) layout props. The layout defaults are `gap={2}` and `ax="start"`, so the trigger hugs its label. The panel takes `w="full"`, so the text spans the block.

## With a chat SDK

Drive the block from the AI SDK's `reasoning` part and the chat's `status`, with no state of your own.

```tsx
const { messages, status } = useChat();

{
  message.parts.map((part, index) =>
    part.type === "reasoning" ? (
      <Reasoning
        key={index}
        streaming={status === "streaming" && part.state === "streaming"}
      >
        {part.text}
      </Reasoning>
    ) : null,
  );
}
```

## Label

- **While streaming** the trigger reads "Thinking…" in a `Shimmer`.
- **Once finished** it reads "Thought for N seconds", or "Thought for 1 second". N is `duration` when passed, or else the seconds measured between `streaming` turning on and off.
- **With no duration from either source** it reads "Reasoning", not "Thought for a few seconds". A transcript loaded from storage never claims a time nobody measured.
- **`label` replaces the English,** as a string or as a function of `{ streaming, duration }`, where `duration` is the prop or else the measured seconds.
- **A string label shimmers while streaming,** like the default. Any other node renders as itself, since `Shimmer` sizes its sweep from a string.

## Open state

- **An uncontrolled block opens when `streaming` turns on,** whether it mounts that way or changes later, and closes one second after it turns off.
- **`defaultOpen={false}` keeps it closed while it streams.**
- **A block that never streamed never closes on its own,** so a finished transcript rendered with `defaultOpen` stays open.
- **`details.cancel()` in `onOpenChange` keeps an uncontrolled block where it is,** as it would on a bare Base UI `Collapsible`.
- **With `open`, the block does none of this.** It stays where the prop says, and `onOpenChange` fires only when the trigger is pressed. A controlled caller owns the timing, so the event details you receive always come from a real press.

## Code blocks

A fenced block in the text renders as `Markdown`'s plain `<pre>`. For highlighted, copyable code, pass the same `overrides` as `MessageResponse`, with a `ChatCodeBlock` as `codeBlock`. That is a wrapper around `CodeBlock` that sets `notations={false}`, so a notation comment in the model's text renders as written. The highlighter loads on the first code block. See [Message's code blocks](message.md#code-blocks) for the component to pass.

```tsx
<Reasoning streaming={streaming} overrides={overrides}>
  {part.text}
</Reasoning>
```

## Accessibility

- **The trigger acts as a button.** It is a `Group` that Base UI gives `role="button"`, `tabIndex`, `aria-expanded` and the Enter and Space keys.
- **Motion stops under `prefers-reduced-motion`.** The shimmer stops and the label stays plain text. The chevron turns without animating.
- **A closed block adds nothing to the reading order.** The panel unmounts when closed.

## Gotchas

- While `children` is empty, as at the very start of a stream, there is nothing to expand. The block renders the label row alone as `data-slot="reasoning-label"`, with no button, chevron or panel. The root stays mounted, so the duration still counts from when `streaming` turned on. The trigger appears, already open while streaming, once text arrives.
- The measured duration is wall-clock time in the browser between the two renders, rounded up. Pass `duration` when the server knows better.
- `streaming` is forwarded to `Markdown`, so half-typed syntax is held back while the text arrives and shown as written once it is done.
- The trigger is a muted row that lifts to the foreground color on hover. It is not a `Button`, which would bring a surface and padding to turn off.
- The root renders `data-slot="reasoning"`, with `data-streaming` while `streaming`. The trigger is `data-slot="reasoning-trigger"` and the panel is `data-slot="reasoning-panel"`.
- `CodeBlock` comes with `@uiid/design-system`. If you install `@uiid/ai` on its own, add `@uiid/code` to your app's dependencies, since `@uiid/ai` does not depend on it.
