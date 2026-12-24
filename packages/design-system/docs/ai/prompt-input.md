# PromptInput

> The composer at the bottom of a chat. It is a textarea that grows with its text, with a send button that turns into stop while a reply is in flight, and room for a row above the text and a row of tools below it.

```tsx
import { PromptInput } from "@uiid/design-system";

<PromptInput onSubmit={({ text }) => send(text)} />;
```

`PromptInput` is also exported from `@uiid/ai`, along with `PromptInputSubmit`. The header, text and footer sit inside one field surface, with one edge, focus ring and tint, because they are [`Textarea`](../forms/textarea.md)'s `before` and `after` slots. When the surface is not a chat composer, use `Textarea` with `before` and `after`.

## Examples

### Basic

Enter sends and Shift+Enter adds a line. `onSubmit` receives the text as `{ text }`. With `value` unset, the composer clears itself after each send.

```tsx
export const Basic = (props: Partial<PromptInputProps>) => {
  const [sent, setSent] = useState<string | null>(null);

  return (
    <Stack gap={3} w="full">
      <PromptInput onSubmit={({ text }) => setSent(text)} {...props} />
      <Text size={-1} color="neutral">
        {sent ? `Sent: ${sent}` : "Nothing sent yet"}
      </Text>
    </Stack>
  );
};
```

### Tools

`tools` puts buttons at the start of the footer row, before the send button. Tools are plain `Button`s with `variant="ghost"`, `shape="square"` and `size="xsmall"`. A string `tooltip` also names an icon-only button.

```tsx
export const WithTools = () => (
  <PromptInput onSubmit={() => {}} tools={<Tools />} />
);
```

### Header

`header` is a row above the text, inside the same surface. Use it for attachment chips, a mode label or a model name.

```tsx
export const WithHeader = () => (
  <PromptInput
    onSubmit={() => {}}
    header={
      <>
        <Button size="xsmall" variant="subtle" shape="pill">
          <PaperclipIcon />
          brief.pdf
        </Button>
        <Button size="xsmall" variant="subtle" shape="pill">
          <SparklesIcon />
          Concise
        </Button>
      </>
    }
  />
);
```

### Statuses

`status` says where the request is. With `onStop` set, `submitted` and `streaming` turn Send into Stop, and `submitted` also shows a spinner. `error` shows an X and still sends.

```tsx
export const Statuses = () => (
  <Stack gap={4} w="full">
    {STATUSES.map((status) => (
      <Stack key={status} gap={1}>
        <Text size={-1} color="neutral" uppercase>
          {status}
        </Text>
        <PromptInput
          status={status}
          onSubmit={() => {}}
          onStop={() => {}}
          defaultValue="A message waiting to go"
        />
      </Stack>
    ))}
  </Stack>
);
```

### Without stop

Without `onStop` there is nothing to stop. While a reply is in flight the button stays a Send that is disabled, with the tooltip "Waiting for the reply".

```tsx
export const WithoutStop = () => (
  <Stack gap={4} w="full">
    {(["submitted", "streaming"] as const).map((status) => (
      <Stack key={status} gap={1}>
        <Text size={-1} color="neutral" uppercase>
          {status}
        </Text>
        <PromptInput
          status={status}
          onSubmit={() => {}}
          defaultValue="A message waiting to go"
        />
      </Stack>
    ))}
  </Stack>
);
```

### Controlled

Pass `value` and `onValueChange` to own the text. The composer then leaves the text alone after a send, so clear it yourself when the send has gone through.

```tsx
export const Controlled = () => {
  const [value, setValue] = useState("");

  return (
    <Stack gap={3} w="full">
      <PromptInput
        value={value}
        onValueChange={setValue}
        onSubmit={() => setValue("")}
      />
      <Text size={-1} color="neutral">
        {value.length} characters
      </Text>
    </Stack>
  );
};
```

### Disabled

`disabled` disables the textarea and the send button.

```tsx
export const Disabled = () => (
  <PromptInput disabled onSubmit={() => {}} tools={<Tools />} />
);

type Turn = { role: "user" | "assistant"; text: string };
```

### In a chat

The transcript sits above in a [`Conversation`](conversation.md) and the composer below. Sending moves the status through `submitted` and `streaming` and back to `ready`, and the conversation stays pinned to the reply as it arrives.

```tsx
export const WithConversation = () => {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [status, setStatus] = useState<ChatStatus>("ready");
  const [draft, setDraft] = useState("");

  useEffect(() => {
    if (status === "submitted") {
      const id = setTimeout(() => setStatus("streaming"), 600);
      return () => clearTimeout(id);
    }
    if (status === "streaming") {
      if (draft.length >= REPLY.length) {
        setTurns((previous) => [
          ...previous,
          { role: "assistant", text: REPLY },
        ]);
        setDraft("");
        setStatus("ready");
        return;
      }
      const id = setTimeout(
        () => setDraft(REPLY.slice(0, draft.length + 3)),
        40,
      );
      return () => clearTimeout(id);
    }
  }, [status, draft]);

  return (
    <Stack gap={3} w="full">
      <Conversation h={280}>
        <ConversationContent>
          {turns.length === 0 && status === "ready" ? (
            <ConversationEmptyState description="Send a message to see the composer cycle through its states" />
          ) : (
            turns.map((turn, index) => (
              <Message key={index} from={turn.role}>
                <MessageContent>
                  <MessageResponse>{turn.text}</MessageResponse>
                </MessageContent>
              </Message>
            ))
          )}
          {status === "streaming" && (
            <Message from="assistant">
              <MessageContent>
                <MessageResponse streaming>{draft}</MessageResponse>
              </MessageContent>
            </Message>
          )}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>
      <PromptInput
        status={status}
        tools={<Tools />}
        onSubmit={({ text }) => {
          setTurns((previous) => [...previous, { role: "user", text }]);
          setStatus("submitted");
        }}
        onStop={() => {
          setDraft("");
          setStatus("ready");
        }}
      />
    </Stack>
  );
};
```

## Props

| Prop       | Type                                                                     | Default   | Description                                                                                 |
| ---------- | ------------------------------------------------------------------------ | --------- | ------------------------------------------------------------------------------------------- |
| `onSubmit` | `(message: { text: string }, event: FormEvent) => void \| Promise<void>` | required  | Called on Enter or Send, with the text and the form event, which is already prevented.      |
| `status`   | `"ready" \| "submitted" \| "streaming" \| "error"`                       | `"ready"` | Where the request is. `submitted` and `streaming` turn Send into Stop when `onStop` is set. |
| `onStop`   | `() => void`                                                             | none      | Called when Stop is pressed. Without it, a request in flight shows a disabled Send.         |
| `header`   | `ReactNode`                                                              | none      | A row above the text, inside the surface.                                                   |
| `tools`    | `ReactNode`                                                              | none      | Buttons at the start of the footer row, before the send button.                             |

Every other prop goes to the underlying [`Textarea`](../forms/textarea.md), except `before`, `after` and `resize`, which PromptInput sets itself. Four defaults differ from Textarea: `placeholder` is "Ask anything", `rows` is `1`, `w` is `"full"`, and the textarea is named "Message" unless you pass `label` or your own `aria-label`. `className` goes to the root `<form>`, and `ref` goes to the `<textarea>`.

### PromptInputSubmit

The send button. PromptInput renders it for you, and it is exported for a footer of your own.

| Prop     | Type                                               | Default   | Description                                                           |
| -------- | -------------------------------------------------- | --------- | --------------------------------------------------------------------- |
| `status` | `"ready" \| "submitted" \| "streaming" \| "error"` | `"ready"` | Submit for `ready` and `error`. Stop for `submitted` and `streaming`. |
| `onStop` | `() => void`                                       | none      | Called instead of submitting while `submitted` or `streaming`.        |

Every other prop goes to the underlying [`Button`](../buttons/button.md). It is a circle at `size="xsmall"`. `children` replaces the icon, `aria-label` replaces the name, and `tooltip` replaces the tooltip in every status.

| Status      | With `onStop`                                                 | Without `onStop`                                                          |
| ----------- | ------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `ready`     | Up arrow, named "Send", `type="submit"`                       | The same                                                                  |
| `error`     | X, named "Send", `type="submit"`                              | The same                                                                  |
| `submitted` | Square, named "Stop", with a spinner over it, `type="button"` | Up arrow, named "Send", disabled, with a spinner over it, `type="button"` |
| `streaming` | Square, named "Stop", `type="button"`                         | Up arrow, named "Send", disabled, `type="button"`                         |

The spinner is `Button`'s own `loading` state, so the button never changes size between statuses.

## With a chat SDK

`status` is the same `ChatStatus` the AI SDK's `useChat` returns, so pass it straight through.

```tsx
import { Button, PromptInput } from "@uiid/design-system";
import { PaperclipIcon } from "@uiid/design-system/icons/paperclip";

const { sendMessage, status, stop } = useChat();

<PromptInput
  status={status}
  onSubmit={({ text }) => sendMessage({ text })}
  onStop={stop}
  tools={
    <Button variant="ghost" shape="square" size="xsmall" tooltip="Attach">
      <PaperclipIcon />
    </Button>
  }
/>;
```

## Sending

- **Enter sends** when the text is not blank and the status is `ready` or `error`. Shift+Enter inserts a newline.
- **Enter does nothing** on blank text, or while the status is `submitted` or `streaming`.
- **Enter during an IME composition is left to the composition.**
- **Send is disabled while the text is blank** or only whitespace, and typing a character enables it again. This holds whether the text is controlled or not. Stop is never disabled for blank text.
- **An uncontrolled textarea is emptied at once after `onSubmit`.** The call is not awaited. With `useChat`, the message is already in the transcript, and a draft kept until a promise settled would be a second copy of it.
- **A controlled `value` is left alone.** Clear it yourself when the send has gone through.
- **Your `onKeyDown` runs first.** Calling `event.preventDefault()` in it stops Enter from sending.

## Styling

- **Height.** The textarea starts at one line and grows with its content through CSS `field-sizing: content`, up to `12rem`, then scrolls. There is no resize handle and no measuring script. Override `--prompt-input-max-height` on the root to change the cap.
- **Root.** The root is a full-width `<form>` with `data-slot="prompt-input"` and `data-status` set to the current status, for styling any state.
- **Rows.** The header and footer are `Group`s with `data-slot="prompt-input-header"`, `prompt-input-footer` and `prompt-input-tools`. The header renders only when `header` is set. The send button is `data-slot="prompt-input-submit"`.

## Accessibility

- **The textarea is named "Message"** unless you pass `label` or your own `aria-label`.
- **A disabled Send stays focusable.** Like every disabled `Button`, it is `aria-disabled`, not natively `disabled`. The native attribute would drop a focused button's focus to the page, so a keyboard user who pressed Send would lose their place until the reply finished.
- **The send button always has a tooltip.** It is the button's name ("Send", "Stop" or your `aria-label`). On the disabled Send that waits for a reply it is "Waiting for the reply", which a screen reader hears as the button's description.
- **The send button keeps focus as the status changes.** Because it always has a tooltip, it stays the same element from one status to the next.

## Gotchas

- A `Button` inside the form is `type="button"` already, so a tool cannot submit by accident.
- Clicking empty space in the header or footer row does nothing, the same as Textarea's slots. Click the text to focus it.
- In a browser without `field-sizing`, the textarea keeps its `rows` height and scrolls, as Textarea does.
- Uncontrolled text lives in PromptInput's state, so a send clears it through Textarea and `data-filled` follows. Controlled text lives in your `value`, and the status lives with your chat.
- Attachments, drag-and-drop and a command menu are out of scope. `onSubmit`'s message is an object so attachments can join it later without a breaking change.
