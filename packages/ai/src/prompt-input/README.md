# PromptInput

> The composer at the bottom of a chat. A textarea that grows with its text, a send button that turns into stop while a reply is in flight when you can stop it, and room for a header row above the text and a row of tools below it. All of it sits inside one field surface, which is [`Textarea`](../../../forms/src/textarea/README.md)'s `before` and `after` slots.

Use PromptInput when you want to:

- Send on Enter and add a line on Shift+Enter, with IME compositions left alone
- Show stop instead of send while a request is `submitted` or `streaming` and you pass `onStop`, driven by the same `ChatStatus` the AI SDK's `useChat` returns
- Put chips or a mode label above the text and tool buttons below it, inside the same edge, focus ring and tint as the text
- Let the textarea grow line by line to a cap, with no resize handle and no measuring script

Reach for `Textarea` with `before` and `after` when the surface is not a chat composer.

## Usage

```tsx
import { PromptInput } from "@uiid/ai";
import { Button } from "@uiid/buttons";
import { PaperclipIcon } from "@uiid/icons/paperclip";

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

Leave `value` unset and the composer clears itself after each send. Pass `value` and `onValueChange` to own the text, and clear it yourself when the send has gone through.

## Props

All [`Textarea`](../../../forms/src/textarea/README.md) props except `before`, `after` and `resize`, plus:

| Prop       | Type                                               | Default   | Description                                                                                                                                 |
| ---------- | -------------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `onSubmit` | `(message: { text }, event: FormEvent) => void`    | —         | Called on Enter or Send, with the text and the already-prevented form event                                                                 |
| `status`   | `"ready" \| "submitted" \| "streaming" \| "error"` | `"ready"` | Where the request is. `submitted` and `streaming` turn send into stop, given `onStop`                                                       |
| `onStop`   | `() => void`                                       | —         | Called when stop is pressed. Without it, a generating request shows Send disabled instead of Stop, with the tooltip "Waiting for the reply" |
| `header`   | `ReactNode`                                        | —         | Row above the text, inside the surface                                                                                                      |
| `tools`    | `ReactNode`                                        | —         | Buttons at the start of the footer row, before the send button                                                                              |

Defaults that differ from Textarea: `placeholder` is "Ask anything", the textarea is named "Message" unless you pass `label` or your own `aria-label`, `rows` is `1`, and `w="full"` is set. `className` goes to the root `<form>`; `ref` goes to the `<textarea>`.

## Parts

### PromptInputSubmit

The send button, rendered by PromptInput and exported for a footer of your own. All [`Button`](../../../buttons/src/button/README.md) props, plus `status` and `onStop`. It is a small circle: an up arrow named "Send" for `ready`, an X for `error`, and a square named "Stop" for `submitted` and `streaming`, with `Button`'s spinner over it while `submitted`. For `ready` and `error` it is `type="submit"`; otherwise it is `type="button"` and calls `onStop`. Without `onStop` there is nothing to stop, so while `submitted` or `streaming` it stays the up arrow named "Send", `type="button"` and disabled, rather than a Stop button that does nothing; the spinner still shows over it while `submitted`. Like every disabled `Button`, that Send is `aria-disabled` and stays focusable: the native `disabled` attribute would drop a focused button's focus to the page, so a keyboard user who pressed Send would lose their place until the reply finished. Its tooltip is its name ("Send", "Stop" or your `aria-label`), or "Waiting for the reply" on that disabled Send, which a screen reader hears as the button's description. Because it always has a tooltip, it stays the same element as the status changes and keeps focus. `children` replaces the icon, `aria-label` replaces the name, and `tooltip` replaces the tooltip in every status.

Tools are plain `Button`s. `variant="ghost" shape="square" size="xsmall"` with a string `tooltip` is the footer's register, and the tooltip also names an icon-only button. A `Button` inside the form is `type="button"` already, so a tool cannot submit by accident.

## Behavior

Enter sends when the text is not blank and the status is `ready` or `error`. Shift+Enter inserts a newline. Enter during an IME composition is left to the composition. Enter while `submitted` or `streaming` does nothing, and so does Enter on blank text. While the text is blank or only whitespace, Send is disabled, through `aria-disabled` so it stays focusable, and typing a character enables it again; this holds whether the text is controlled or not. Stop is never disabled for blank text.

After `onSubmit`, an uncontrolled textarea is emptied at once. The call is not awaited: with `useChat`, the message is already in the transcript, and a draft kept until a promise settled would be a second copy of it. A controlled `value` is left alone.

The textarea starts at one line and grows with its content through CSS `field-sizing: content`, up to `12rem`, then scrolls. Override `--prompt-input-max-height` on the root to change the cap. In a browser without `field-sizing`, the textarea keeps its `rows` height and scrolls, as Textarea does.

## Notes

- The root is a full-width `<form>` with `data-slot="prompt-input"` and `data-status` set to the current status, for styling any state.
- The header and footer are `Group`s with `data-slot="prompt-input-header"`, `prompt-input-footer` and `prompt-input-tools`. The header renders only when `header` is set.
- Clicking empty space in a row does nothing, the same as Textarea's slots. Click the text to focus it.
- Uncontrolled text lives in PromptInput's state, so a send clears it through Textarea and `data-filled` follows. Controlled text lives in your `value`; the status lives with your chat.
- Attachments, drag-and-drop and a command menu are out of scope. `onSubmit`'s message is an object so attachments can join it later without a breaking change.
