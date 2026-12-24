# Textarea

> A text control for more than one line. It has the same label, description, sizes and validation as Input, and can be resized by dragging.

```tsx
import { Textarea } from "@uiid/design-system";

<Textarea label="Release notes" placeholder="What changed?" />;
```

`Textarea` is also exported from `@uiid/forms`. For a single line of text, use [`Input`](../input/README.md).

## Examples

### With a label

`label` and `description` put a label above the control and help text below it, so you don't compose a `Field` yourself. `action` adds content at the end of the label row.

<!-- example: WithLabel -->

### Sizes

`size` is `xsmall`, `small`, `medium` (the default) or `large`. It sets the font size, the padding and a minimum height, not a fixed height, so `rows` and the resize handle still grow the control.

<!-- example: Sizes -->

### Rows

`rows` sets the starting height. The default is 3.

<!-- example: Rows -->

### Resize

`resize` limits the drag handle to one direction: `vertical` (the default), `horizontal`, `both` or `none`.

<!-- example: Resize -->

### Colors

`color` takes a palette hue. It tints the surface the same way it does on Input, so a tinted input and textarea match.

<!-- example: Colors -->

### Ghost

`variant="ghost"` drops the resting surface.

<!-- example: Ghost -->

### Full width

`w="full"` stretches the textarea to its container. A number sets a width in px.

<!-- example: Fullwidth -->

### Before and after

`before` puts a row above the text and `after` puts one below it. Both sit inside the field surface, so they share its edge, focus ring and tint. Use them for chips above a composer, or tools and a submit button below it.

<!-- example: BeforeAfterSlots -->

### Pending send

Mark the textarea `aria-disabled` while a message sends, not `disabled`, so focus stays in the field. The slots go inert with it. A Send button pressed from the keyboard hands its focus to the textarea.

<!-- example: PendingSend -->

### Required

`required` marks the label and the textarea itself.

<!-- example: Required -->

### Disabled and read-only

`disabled` reaches the field around the textarea too, so the label and description dim with it. `readOnly` shows the text without letting it change.

<!-- example: Disabled -->

### Invalid

Give the textarea a `name` and a surrounding [`Form`](../form/README.md) puts the matching entry of its `errors` map on it. The error replaces the `description` while it shows.

<!-- example: Invalid -->

### Controlled

Leave `value` unset and the textarea keeps its own state. Pass `value` and `onValueChange` to drive it yourself. `onValueChange` receives the string first, not an event.

<!-- example: Controlled -->

## Props

| Prop            | Type                                             | Default      | Description                                                                                                                                 |
| --------------- | ------------------------------------------------ | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`         | `ReactNode`                                      | none         | The label above the control.                                                                                                                |
| `description`   | `ReactNode`                                      | none         | Help text below the control. An error replaces it while it shows.                                                                           |
| `action`        | `ReactNode`                                      | none         | Content at the end of the label row.                                                                                                        |
| `size`          | `"xsmall" \| "small" \| "medium" \| "large"`     | `"medium"`   | The control size: font size, padding and minimum height.                                                                                    |
| `rows`          | `number`                                         | `3`          | The starting height, in lines.                                                                                                              |
| `resize`        | `"none" \| "vertical" \| "horizontal" \| "both"` | `"vertical"` | The directions the drag handle allows.                                                                                                      |
| `variant`       | `"ghost"`                                        | filled       | `ghost` drops the resting surface.                                                                                                          |
| `color`         | `PaletteColor`, such as `"red"` or `"blue"`      | none         | The palette hue for the surface.                                                                                                            |
| `w`             | `number \| "full" \| "screen" \| null`           | none         | A width in px, or the container's width.                                                                                                    |
| `before`        | `ReactNode`                                      | none         | Rendered above the text, inside the field surface.                                                                                          |
| `after`         | `ReactNode`                                      | none         | Rendered below the text, inside the field surface.                                                                                          |
| `onValueChange` | `(value, eventDetails) => void`                  | none         | Fires when the text changes, with the string first and Base UI's change details second.                                                     |
| `FieldProps`    | `FieldProps`                                     | none         | Reaches the Field around the control. Takes no `name`, `required`, `disabled`, `size`, `w`, `label`, `description`, `action` or `children`. |
| `ref`           | `Ref<HTMLTextAreaElement>`                       | none         | Lands on the `<textarea>`.                                                                                                                  |

Every other prop goes to the `<textarea>` element itself, with or without slots. That includes `name`, `value`, `defaultValue`, `onChange`, `onBlur`, `maxLength`, `readOnly` and `className`.

## Validation

Validity comes from the surrounding [`Form`](../form/README.md) or [`Field`](../field/README.md). `FieldProps` reaches the field around the textarea, which is where `validate` and `validationMode` live.

An error owned somewhere else, such as a form library's, arrives the same way. This turns the textarea red and shows the message in the description's place:

```tsx
<Textarea
  label="Notes"
  FieldProps={{ invalid: true, ErrorProps: { match: true, children: message } }}
/>
```

Native props and `ref` land on the element, so react-hook-form's `register` spreads straight on:

```tsx
<Textarea label="Notes" {...register("notes")} />
```

## Slots

`before` and `after` are the same slots Input has, stacked above and below the control instead of beside it.

- With either slot set, the surface moves to an [`InputWrapper`](../input/README.md) in its vertical orientation. The wrapper takes `w`, `variant` and `color`. The textarea keeps `size` and `resize`, and `ref`, `className`, `rows` and the native props still land on the `<textarea>`.
- With neither slot set, nothing changes. A slot coming or going keeps the textarea mounted, with its focus and text.
- The wrapper reads disabled and invalid off the textarea and nothing deeper. A disabled Send button or an invalid input in a slot leaves the field alone.
- A `Button` or other control in a slot takes its own press. Pressing plain text, an icon or empty space in a slot row focuses the textarea, the same as Input.

## Accessibility

- **Slot controls keep their DOM order.** A control in `before` comes before the textarea in the tab order, and one in `after` follows it.
- **Slots go inert with the textarea.** While it is `disabled` or `aria-disabled="true"`, the slots are `inert`, so their buttons leave the tab order with it.
- **`aria-disabled` keeps focus in the field.** A slot button that has focus when the textarea turns `aria-disabled`, such as Send pressed from the keyboard while the message sends, hands focus to the textarea. A natively `disabled` textarea can't take focus, so there focus still leaves the field. Use `aria-disabled` when it should stay.

## Gotchas

- **`resize` drags the textarea, not the wrapper around it.** A composer with a toolbar usually wants `resize="none"`.
- **`color` is the palette hue,** not the native `color` attribute, which Textarea doesn't accept.
- **There is no Base UI Textarea.** This is a `<textarea>` adopted into Base UI's `Field.Control`. Its props are the native textarea's, plus `onValueChange` from `Field.Control`.
