# Conversation

> The scroll region of a chat. It stays on the newest message while a reply streams in, lets go when the reader scrolls up, and shows a button to bring them back down.

```tsx
import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  ConversationScrollButton,
  Message,
} from "@uiid/design-system";

<Conversation h={480}>
  <ConversationContent>
    {messages.length === 0 ? (
      <ConversationEmptyState />
    ) : (
      messages.map((message) => <Message key={message.id} {...message} />)
    )}
  </ConversationContent>
  <ConversationScrollButton />
</Conversation>;
```

All four parts are also exported from `@uiid/ai`. Each turn inside is a [`Message`](/ai/message.md), and the composer below it is a [`PromptInput`](/ai/prompt-input.md). When the content does not grow while it is on screen, use a plain [`Stack`](/layout/stack.md).

## Examples

### Basic

A transcript taller than the region. It opens at its newest message. Scroll up and the button appears, and one press brings you back to the bottom.

```tsx
export const Basic = (props: ConversationProps) => (
  <Conversation h={360} {...props}>
    <ConversationContent>
      {TRANSCRIPT.map((turn, index) => (
        <MessageTurn key={index} {...turn} />
      ))}
    </ConversationContent>
    <ConversationScrollButton />
  </Conversation>
);
```

### Streaming

While pinned, the region keeps the newest text in view as it arrives. Scroll up while this runs: the region lets go, the button appears, and new text no longer moves you. Pass `aria-busy` to `ConversationContent` while a reply is in flight, as this example does.

```tsx
export const Streaming = () => {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");

  const exchange = EXCHANGES[(turns.length / 2) % EXCHANGES.length];
  const reply = exchange[1];
  const done = draft.length >= reply.length;

  useEffect(() => {
    const id = setTimeout(
      () => {
        if (done) {
          setTurns((previous) => [
            ...previous,
            { role: "user", text: exchange[0] },
            { role: "assistant", text: reply },
          ]);
          setDraft("");
        } else {
          setDraft(reply.slice(0, draft.length + 3));
        }
      },
      done ? 1500 : 40,
    );
    return () => clearTimeout(id);
  }, [draft, done, exchange, reply]);

  return (
    <Conversation h={360}>
      {/* Holds the log's announcements until the reply settles. */}
      <ConversationContent aria-busy={!done}>
        {turns.map((turn, index) => (
          <MessageTurn key={index} {...turn} />
        ))}
        <MessageTurn role="user" text={exchange[0]} />
        <MessageTurn role="assistant" text={draft} streaming />
      </ConversationContent>
      <ConversationScrollButton />
    </Conversation>
  );
};
```

### Centered column

`maxw` on `ConversationContent` caps the column of messages and `mx="auto"` centers it. The region and its scrollbar still span the full width.

```tsx
export const CappedColumn = (props: ConversationProps) => (
  <Conversation h={360} {...props}>
    <ConversationContent maxw={480} mx="auto">
      {TRANSCRIPT.map((turn, index) => (
        <MessageTurn key={index} {...turn} />
      ))}
    </ConversationContent>
    <ConversationScrollButton />
  </Conversation>
);
```

### Empty state

`ConversationEmptyState` goes inside `ConversationContent`, where it centers in the region's full height. `title`, `description` and `icon` set its content, and `children` replaces all three.

```tsx
export const EmptyState = () => (
  <Conversation h={360}>
    <ConversationContent>
      <ConversationEmptyState icon={<MessageSquareIcon />} />
    </ConversationContent>
  </Conversation>
);
```

## Props

| Part                       | What it is for                                                       |
| -------------------------- | -------------------------------------------------------------------- |
| `Conversation`             | The region. It holds the pinned state and does not scroll itself.    |
| `ConversationContent`      | The scroller and the column of messages inside it.                   |
| `ConversationEmptyState`   | A centered heading and line of text for a chat with no messages yet. |
| `ConversationScrollButton` | The button back to the bottom. It renders only while scrolled up.    |

### Conversation props

`Conversation` has no props of its own. Every prop goes to the underlying [`Box`](/layout/box.md). It does not size itself, so give it a height with `h` (a number or `"full"`), or `grow` inside a `Stack`.

### ConversationContent

| Prop          | Type                  | Default | Description                                                      |
| ------------- | --------------------- | ------- | ---------------------------------------------------------------- |
| `viewportRef` | `Ref<HTMLDivElement>` | none    | The element that scrolls, for scroll state and scroll listeners. |

Every other prop, including `ref`, goes to the column, which is a [`Stack`](/layout/stack.md). Its defaults are `ax="stretch"`, `w="full"`, `gap={8}` and `p={4}`, so messages span the region.

### ConversationEmptyState

| Prop           | Type                    | Default                                       | Description                                                  |
| -------------- | ----------------------- | --------------------------------------------- | ------------------------------------------------------------ |
| `title`        | `string`                | `"No messages yet"`                           | The heading.                                                 |
| `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6` | `3`                                           | The level of the heading element, to fit the page's outline. |
| `description`  | `string`                | `"Start a conversation to see messages here"` | The supporting line under the heading.                       |
| `icon`         | `ReactNode`             | none                                          | An icon rendered above the heading.                          |
| `children`     | `ReactNode`             | none                                          | Replaces the icon, title and description.                    |

Every other prop goes to the underlying `Stack`.

### ConversationScrollButton

`ConversationScrollButton` has no props of its own. Every prop goes to the underlying [`Button`](/buttons/button.md). By default it is a small subtle circle with a down arrow and the label "Scroll to bottom". Pass `aria-label`, `variant`, `size` or `children` to change any of that. Your `onClick` runs first, and calling `event.preventDefault()` in it skips the scroll.

## Scroll behavior

- **It starts pinned.** The region opens at its newest message. While pinned, content growing or the region shrinking keeps the bottom in view with an instant jump. That includes the region shrinking under a growing prompt input.
- **Any scroll up releases the pin,** however small, so an arrow key or a slow trackpad lets go even while tokens arrive. The button appears, and content that arrives afterwards does not move the reader.
- **Scrolling back down re-pins.** Coming within 70px of the bottom pins the region again without pressing anything.
- **The button scrolls to the bottom and re-pins.** Its scroll is smooth by default and instant under `prefers-reduced-motion: reduce`, through the scroller's CSS `scroll-behavior`.
- **Some things never release the pin.** A smooth scroll in progress does not release itself, and content that shrinks while pinned does not either.
- **A resize can re-pin.** If the region grows, or content shrinks, until a scrolled-up reader is at the bottom, the region pins again.
- **A short transcript shows no button.** A transcript shorter than the region has nowhere to scroll.

## Loading older messages

`ref` on `ConversationContent` reaches the column, which grows. `viewportRef` reaches the scroller, which scrolls. Use `viewportRef` to read scroll state or listen to scroll, for example to load older history near the top.

To keep the reader's place when you prepend:

1. Note `scrollHeight - scrollTop` just before the update. Do this once the older page has arrived, not when you asked for it.
2. Restore it in a layout effect in the component that prepends, keyed on the messages, with `scrollTo({ top: scrollHeight - saved, behavior: "instant" })`.

## Accessibility

- **The column is a log.** `ConversationContent` renders the column with `role="log"` and the label "Conversation". Pass `aria-label` to rename it, or `aria-labelledby` to name it after a visible heading.
- **Pass `aria-busy` while a reply streams.** The log is a polite live region, so a screen reader may read a reply out in fragments as it arrives. `aria-busy` holds announcements until the reply settles.
- **The scroll button is not announced as a message.** The log is the column, not the region, so the button appearing and disappearing is outside it.
- **The scroller is in the tab order,** so the keyboard can scroll it in every browser, including Safari, which does not make a scroll container focusable on its own. It is an unnamed scroll container, and its content is announced through the log inside it.
- **The focus ring is inset,** since the region clips anything outside it.
- **Focus moves to the scroller when the button is pressed.** The button unmounts once the region is back at the bottom. Pressing it while it has focus moves focus to the scroller first, so focus never falls back to the page body.

## Gotchas

### Layout

- `ConversationScrollButton` is a sibling of `ConversationContent`, not a child. That anchors it to the region, so it does not scroll away with the messages.
- The scroll button is positioned against the region, centered 1rem above its bottom edge.
- Without a height from `h` or `grow`, the region has nothing to scroll within.

### Scrolling from code

- A bare `scrollTop` assignment on the scroller animates, because the scroller is `scroll-behavior: smooth`. Use `scrollTo` with `behavior: "instant"` for a jump.
- Pass a `useRef` or a stable callback as `viewportRef`. A new callback on each render detaches and reattaches it, so a listener added there without a cleanup piles up.

### Slots and rendering

- The parts render `data-slot="conversation"`, `conversation-viewport` (the scroller), `conversation-content` (the column), `conversation-empty-state` and `conversation-scroll-button`.
- `Conversation`, `ConversationContent` and `ConversationScrollButton` are client components. `ConversationEmptyState` has no state and renders on the server.
- The server render is the pinned state, so the button is absent from server HTML.
- The pinning is a local hook, `useStickToBottom`, with no dependency behind it. The hook is not exported.
