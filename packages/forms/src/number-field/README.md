# Number Field

> A numeric input with stepper buttons on either side. It steps from the keyboard, formats the number for the locale, and gives the value back as a `number`.

```tsx
import { NumberField } from "@uiid/design-system";

<NumberField label="Quantity" defaultValue={1} min={1} />;
```

`NumberField` is also exported from `@uiid/forms`. For free text, use [`Input`](../input/README.md). To pick a value by dragging, use [`Slider`](../slider/README.md).

## Examples

### With a label

`label` and `description` put a label above the control and help text below it, so you don't compose a [`Field`](../field/README.md) yourself.

<!-- example: WithLabel -->

### Sizes

`size` is `xsmall`, `small`, `medium` (the default) or `large`. It sizes the stepper buttons and the input together.

<!-- example: Sizes -->

### Colors

`color` takes a palette hue. The hue goes on the whole cluster, so the stepper buttons and the input between them read as one field.

<!-- example: Colors -->

### Min and max

`min` and `max` bound the range. A stepper button disables itself when the value can't go further.

<!-- example: MinMax -->

### Steps

`step` sets the increment. `largeStep` applies while Shift is held and `smallStep` while Alt is held. `snapOnStep` rounds the value to the step grid.

<!-- example: Steps -->

### Formatting

`format` takes `Intl.NumberFormat` options. Currency, percent and units all work.

<!-- example: Format -->

### Placeholder

`placeholder` shows in the input while it has no value.

<!-- example: Placeholder -->

### Required

`required` marks the label and the input.

<!-- example: Required -->

### Disabled and read-only

`disabled` blocks the input and both stepper buttons. `readOnly` shows the value without letting it change.

<!-- example: Disabled -->

### Invalid

Give the field a `name` and a surrounding [`Form`](../form/README.md) puts the matching entry of its `errors` map on it. The error replaces the `description` while it shows.

<!-- example: Invalid -->

### Controlled

Leave `value` unset and the field keeps its own state, starting from `defaultValue`. Pass `value` and `onValueChange` to drive it yourself. The value is a `number`, or `null` when the input is empty.

<!-- example: Controlled -->

### Scrub area

Build the field from its parts to add a scrub area. Dragging the label changes the value, which is faster than stepping for coarse adjustments.

<!-- example: WithScrubArea -->

### Change and commit

`onValueChange` fires on every keystroke and on every step of a scrub or wheel drag. `onValueCommitted` fires once the interaction settles: on blur after typing, or on pointer release after a scrub or a stepper press. Drag the label or type a few digits to see the two counts diverge.

<!-- example: Committed -->

## Props

| Prop               | Type                                         | Default    | Description                                                                                                                            |
| ------------------ | -------------------------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `label`            | `ReactNode`                                  | none       | The label above the control.                                                                                                           |
| `description`      | `ReactNode`                                  | none       | Help text below the control. A form error replaces it while it shows.                                                                  |
| `action`           | `ReactNode`                                  | none       | Content for the field's action slot, passed to [`Field`](../field/README.md).                                                          |
| `placeholder`      | `string`                                     | none       | Shown in the input while it is empty.                                                                                                  |
| `size`             | `"xsmall" \| "small" \| "medium" \| "large"` | `"medium"` | The control size, for the steppers and the input together.                                                                             |
| `color`            | `PaletteColor`, such as `"red"` or `"blue"`  | none       | The palette hue for the whole cluster.                                                                                                 |
| `onValueChange`    | `(value, eventDetails) => void`              | none       | Fires on every keystroke and every step of a scrub or wheel drag.                                                                      |
| `onValueCommitted` | `(value, eventDetails) => void`              | none       | Fires once the interaction settles. Use it for work that writes or fetches.                                                            |
| `RootProps`        | `NumberFieldRootProps`                       | none       | Reaches the root. A top-level prop wins over the same key here.                                                                        |
| `GroupProps`       | `NumberFieldGroupProps`                      | none       | Reaches the group. Takes no `size`, `color` or `children`.                                                                             |
| `DecrementProps`   | `NumberFieldDecrementProps`                  | none       | Reaches the decrement button. Takes no `disabled`.                                                                                     |
| `IncrementProps`   | `NumberFieldIncrementProps`                  | none       | Reaches the increment button. Takes no `disabled`.                                                                                     |
| `InputProps`       | `NumberFieldInputProps`                      | none       | Reaches the input. Takes no `size`, `color`, `placeholder` or `required`.                                                              |
| `FieldProps`       | `FieldProps`                                 | none       | Reaches the Field around the control. Takes no `name`, `required`, `disabled`, `size`, `label`, `description`, `action` or `children`. |

Every other prop, including `value`, `defaultValue`, `min`, `max`, `step`, `largeStep`, `smallStep`, `snapOnStep`, `format`, `name`, `required`, `disabled` and `readOnly`, goes to the underlying [Base UI Number Field](https://base-ui.com/react/components/number-field) root.

## Composition

Each part is exported, so you can lay the field out yourself, as the scrub area example does.

| Part                         | What it is                                                                |
| ---------------------------- | ------------------------------------------------------------------------- |
| `NumberFieldRoot`            | Holds the state and takes the value props. Renders no control of its own. |
| `NumberFieldGroup`           | The row the controls sit in. Takes `size` and `color`.                    |
| `NumberFieldDecrement`       | The button that steps down.                                               |
| `NumberFieldInput`           | The input. Takes `size` and `color`.                                      |
| `NumberFieldIncrement`       | The button that steps up.                                                 |
| `NumberFieldScrubArea`       | An area that changes the value when dragged.                              |
| `NumberFieldScrubAreaCursor` | The cursor shown while scrubbing.                                         |

`NumberFieldGroup` renders a `Group`, so it and `GroupProps` take its layout props (`gap`, `p`, `ax`, `ay` and the rest) alongside Base UI's.

## Gotchas

- **Pick the change handler by what it costs.** `onValueChange` suits cheap per-step work, such as mirroring the value into local state or moving a preview. Put anything that writes, fetches or navigates on `onValueCommitted`, or you get a round trip per character.
- **Don't derive `value` from expensive work.** If `value` only updates when that work resolves, the field lags what was typed or dragged and looks broken. Keep the value in local state and report on commit.
- **`size` is the control size,** not the native character-width attribute. This is the same exception [`Input`](../input/README.md) makes.
- **Set `disabled` on NumberField itself.** `DecrementProps` and `IncrementProps` don't take it.
- **A `render` of your own on the group replaces the `Group`.** Layout props passed beside it then reach your element as plain attributes.
