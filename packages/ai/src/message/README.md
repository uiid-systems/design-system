# Message

> One turn of a chat. A user turn sits at the end of the column in a filled bubble, and an assistant turn sits at the start as plain prose.

```tsx
import { Message, MessageContent, MessageResponse } from "@uiid/design-system";

<Message from="assistant">
  <MessageContent>
    <MessageResponse>{text}</MessageResponse>
  </MessageContent>
</Message>;
```

All three parts are also exported from `@uiid/ai`. `MessageContent` holds the body, and `MessageResponse` renders a markdown reply through [`Markdown`](../../../markdown/src/markdown/README.md). Put the turns in a [`Conversation`](../conversation/README.md) for the scroll region. When there is no transcript, use `Markdown` on its own.

## Examples

### Basic

One assistant turn. `from` says who sent it, and that sets the alignment and the surface.

<!-- example: Basic -->

### User and assistant

A user turn sits at the end of the column in a bubble. An assistant turn sits at the start with no surface. The author is clear from alignment and surface alone, with no avatars or labels.

<!-- example: UserAndAssistant -->

### Streaming

Pass `streaming` to `MessageResponse` while the text is still arriving. Half-typed markdown syntax is held back until it is complete, so it does not flash.

<!-- example: Streaming resettable -->

### With actions

An actions row is not a part. Put a `Group` of plain `Button`s after `MessageContent`, inside the same `Message`, and it lines up with the content because the turn aligns its children. Use `variant="ghost"`, `shape="square"` and `size="xsmall"`, with a string `tooltip` that also names each icon-only button.

<!-- example: WithActions -->

For a toolbar with metadata on the other side, give the same `Group` `ax="space-between"` and `w="full"`.

### In a conversation

A transcript of turns inside a `Conversation`, each assistant turn with its actions row.

<!-- example: WithConversation -->

## Props

| Part              | What it is for                              |
| ----------------- | ------------------------------------------- |
| `Message`         | The turn. It aligns its children by author. |
| `MessageContent`  | The body. On a user turn it is the bubble.  |
| `MessageResponse` | A markdown reply, which can stream.         |

### Message props

| Prop   | Type                                | Default  | Description                                            |
| ------ | ----------------------------------- | -------- | ------------------------------------------------------ |
| `from` | `"user" \| "assistant" \| "system"` | required | Who sent the turn. Sets the alignment and the surface. |

Every other prop goes to the underlying [`Stack`](../../../layout/src/stack/README.md). Its defaults are `gap={2}` and `w="full"`. A user turn also defaults to `ax="end"` and `ml="auto"` (unless you pass `m` or `mx`), and any other turn to `ax="start"`, so what follows the content lines up with it.

### MessageContent

`MessageContent` has no props of its own. Every prop goes to the underlying `Stack`, with `gap={2}` as the default.

### MessageResponse

`MessageResponse` has no props of its own. Every prop goes to the underlying [`Markdown`](../../../markdown/src/markdown/README.md), including `streaming` and `overrides`.

## With a chat SDK

`from` takes the same roles as the AI SDK's `UIMessage["role"]`, so a message from `useChat` maps straight onto the parts. Only the last message streams.

```tsx
const { messages, status } = useChat();

{
  messages.map((message) => (
    <Message key={message.id} from={message.role}>
      <MessageContent>
        <MessageResponse
          streaming={status === "streaming" && message === messages.at(-1)}
        >
          {message.text}
        </MessageResponse>
      </MessageContent>
    </Message>
  ));
}
```

`MessageResponse` is memoized, so a finished message is not compiled again on every token of the one that is streaming.

## Code blocks

A fenced block in a reply renders as `Markdown`'s plain `<pre>`, styled by `Prose`. For highlighted, copyable code, pass a [`CodeBlock`](../../../code/src/code-block/README.md) through `overrides.codeBlock`.

Define the component and the object once, outside render, so each block keeps its instance while the reply streams:

```tsx
import { CodeBlock, MessageResponse } from "@uiid/design-system";
import type {
  MarkdownCodeBlockProps,
  MarkdownOverrides,
} from "@uiid/design-system";

const ChatCodeBlock = ({ code, language }: MarkdownCodeBlockProps) => (
  <CodeBlock
    code={code}
    language={language ?? "text"}
    notations={false}
    hideLanguageIcon
  />
);

const overrides: MarkdownOverrides = { codeBlock: ChatCodeBlock };

<MessageResponse overrides={overrides}>{message.text}</MessageResponse>;
```

- `language ?? "text"`: a bare `CodeBlock` reads a missing language as TypeScript, so a fence with none would be colored as TypeScript. A language the highlighter does not know already renders plain.
- `notations={false}`: the model's text is not yours, so a `// [!code --]` in it renders as written. Otherwise it would mark a line as removed that the copy button still copies.
- `hideLanguageIcon`: no bar above the code. The copy button floats in its corner, and it is the only button a `CodeBlock` shows by default.
- The highlighter loads on the first code block, so a reply with no code downloads none of it.
- While the reply streams, an open fence renders through `ChatCodeBlock` from its first line, and the same instance receives the text as it grows.

[`Reasoning`](../reasoning/README.md) takes the same `overrides`.

## Styling

- **The bubble.** On a user turn, `MessageContent` has a `--palette-tint-hover` fill, so it stays visible on a `Card`. With no palette set by an ancestor it uses the neutral palette's. Its text is the palette's `--palette-on-tint` color, which a `MessageResponse` inside takes too. It has the global border radius and `0.75rem` by `1rem` of padding.
- **Code in the bubble.** Inline and block code inside the bubble sit on the page background, so they don't vanish into the fill.
- **Other turns.** On any other turn `MessageContent` has no surface. A code block in it takes the accent shade, so it shows on a white page.
- **Width.** A turn is capped at 95% of the column, so a bubble never touches the far edge. Any `maxw`, a pixel width or `"full"`, replaces the cap. `MessageContent` never widens the turn.
- **Long words.** A long unbroken token in the text, such as a URL, breaks onto the next line instead of overflowing.
- **Slots.** The parts render `data-slot="message"`, `message-content` and `message-response`. The root also has `data-from` set to `from`, for styling either kind of turn.

## Accessibility

- **Each turn is a named group.** Alignment and the bubble only show the author visually, so the root is `role="group"` with `aria-label` set to `` `Message from ${from}` ``. Pass `role` or `aria-label` to replace either, such as a product name for the assistant.

## Gotchas

- `from="system"` renders like `assistant`. A chat column needs two alignments, not three.
- The bubble is a CSS rule keyed on the root's `data-from`. `MessageContent` does not take `from`, and there is no context between the parts.
- `MessageResponse` is `Markdown`, which is memoized on all of its props. Pass a stable `render` element or none, or the memo never hits.
- No part holds state or uses a hook, so all three render on the server. A `CodeBlock` passed through `overrides` is a client component and highlights on the client.
- `CodeBlock` comes with `@uiid/design-system`. If you install `@uiid/ai` on its own, add `@uiid/code` to your app's dependencies, since `@uiid/ai` does not depend on it.
