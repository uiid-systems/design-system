# Suggestion

> A canned prompt the reader can send with one press. Use a few as starting prompts under an empty conversation, or as follow-ups under the last reply.

```tsx
import { Suggestion } from "@uiid/design-system";

<Suggestion onClick={() => send("Summarize this page")}>
  Summarize this page
</Suggestion>;
```

`Suggestion` is also exported from `@uiid/ai`. It is a [`Button`](/buttons/button.md) with subtle, pill and small defaults and a `data-slot`, and nothing else. When the thing pressed is not a prompt to send, use `Button`.

## Examples

### Basic

The text is `children` and `onClick` is the native handler, so close over the text in the `map`. A `Group` with `wrap` lays the pills out.

```tsx
export const Basic = (props: Partial<SuggestionProps>) => {
  const [picked, setPicked] = useState<string | null>(null);

  return (
    <Stack gap={3} w="full">
      <Group gap={2} wrap>
        {SUGGESTIONS.map((text) => (
          <Suggestion key={text} onClick={() => setPicked(text)} {...props}>
            {text}
          </Suggestion>
        ))}
      </Group>
      <Text size={-1} color="neutral">
        {picked ? `Sent: ${picked}` : "Pick a suggestion"}
      </Text>
    </Stack>
  );
};
```

### Under an empty state

Put the pills after a [`ConversationEmptyState`](/ai/conversation.md), at the foot of the empty region where the first message will land. `ax="center"` on the `Group` centers them.

```tsx
export const WithEmptyState = () => (
  <Conversation h={360}>
    <ConversationContent>
      <ConversationEmptyState icon={<MessageSquareIcon />} />
      <Group gap={2} wrap ax="center">
        {SUGGESTIONS.map((text) => (
          <Suggestion key={text}>{text}</Suggestion>
        ))}
      </Group>
    </ConversationContent>
  </Conversation>
);
```

## Props

Suggestion has no props of its own. It changes three of `Button`'s defaults:

| Prop      | Type                                         | Default    | Description                |
| --------- | -------------------------------------------- | ---------- | -------------------------- |
| `variant` | `"subtle" \| "ghost"`                        | `"subtle"` | How strong the surface is. |
| `shape`   | `"pill" \| "square" \| "circle"`             | `"pill"`   | The shape of the button.   |
| `size`    | `"xsmall" \| "small" \| "medium" \| "large"` | `"small"`  | The control size.          |

Every other prop goes to the underlying [`Button`](/buttons/button.md). Pass `color` for a palette tint.

## With a chat SDK

```tsx
import { Group, Suggestion } from "@uiid/design-system";

const { sendMessage } = useChat();

<Group gap={2} wrap>
  {suggestions.map((text) => (
    <Suggestion key={text} onClick={() => sendMessage({ text })}>
      {text}
    </Suggestion>
  ))}
</Group>;
```

## Gotchas

- There is no `Suggestions` container. A `Group` with `wrap` lays the pills out, and `ax="center"` centers them under an empty state.
- It renders `data-slot="suggestion"` and `type="button"`, so a pill inside a form never submits it.
- Suggestion has no state and renders on the server.
