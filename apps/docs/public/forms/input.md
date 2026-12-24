# Input

> A single-line text input. Pass a label and a description and it builds its own field around the control. Pass neither and it renders bare.

```tsx
import { Input } from "@uiid/design-system";

<Input label="Email" type="email" placeholder="you@example.com" />;
```

`Input` is also exported from `@uiid/forms`. For numbers use [`NumberField`](/forms/number-field.md), and for multiple lines use [`Textarea`](/forms/textarea.md). [`MaskInput`](/forms/mask-input.md) is the same Input with `mask` required.

## Examples

### Basic

A bare input. `type` is forwarded, so `email`, `password`, `search` and `url` all work.

```tsx
export const Default = () => <Input placeholder="Placeholder" />;
```

### Label and description

`label` and `description` build a [`Field`](/forms/field.md) around the input, so you don't compose one by hand. `action` puts content at the end of the label row.

```tsx
export const WithLabel = () => (
  <Input
    label="Email"
    description={DESCRIPTION}
    placeholder="you@example.com"
  />
);
```

### Sizes

`size` is `xsmall`, `small`, `medium` (the default) or `large`. It sets the height, font size and padding, and scales the label and description to match.

```tsx
export const Sizes = () => (
  <Stack gap={4}>
    {SIZES.map((size) => (
      <Input
        key={size}
        size={size}
        label={size}
        placeholder="you@example.com"
      />
    ))}
  </Stack>
);
```

### Colors

`color` takes a palette hue. Background, border and text all resolve from the one hue. An invalid input keeps its tint while the edge turns red.

```tsx
export const Colors = () => (
  <Stack gap={4}>
    {PALETTE_HUES.map((color) => (
      <Input
        key={color}
        color={color}
        label={color}
        placeholder="you@example.com"
      />
    ))}
  </Stack>
);
```

### Before and after

`before` and `after` put an icon, a unit or a button inside the control. An icon takes the field's icon size and a muted color.

```tsx
export const BeforeAfterSlots = () => (
  <Stack gap={4}>
    <Input before={<SearchIcon />} placeholder="Search" />
    <Input after={<AtSignIcon />} placeholder="Email" />
    <Input
      before={<LockIcon />}
      after={<Text size={-1}>optional</Text>}
      placeholder="Password"
      type="password"
    />
    <Input
      before={<Text size={-1}>$</Text>}
      after={<Text size={-1}>.00</Text>}
      placeholder="0"
    />
  </Stack>
);
```

### Ghost

`variant="ghost"` has no fill or border at rest.

```tsx
export const Ghost = () => (
  <Stack gap={4}>
    <Input variant="ghost" placeholder="Ghost" />
    <Input
      variant="ghost"
      before={<SearchIcon />}
      placeholder="Ghost with a slot"
    />
  </Stack>
);
```

### Full width

`w="full"` fills the container. A number sets a width in px.

```tsx
export const Fullwidth = () => (
  <Stack gap={4} w="full">
    <Input w="full" placeholder="Fullwidth" />
    <Input placeholder="Not full width" />
  </Stack>
);
```

### Required

`required` marks the label and the input itself.

```tsx
export const Required = () => (
  <Input label="Email" required placeholder="you@example.com" />
);
```

### Disabled and read-only

`disabled` reaches the field around the input too, so the label and description dim with the control. `readOnly` keeps the value visible and stops it from changing.

```tsx
export const Disabled = () => (
  <Stack gap={4}>
    <Input label="Disabled" disabled placeholder="you@example.com" />
    <Input label="Read only" readOnly defaultValue="you@example.com" />
  </Stack>
);
```

### Invalid

Give the input a `name` and a surrounding [`Form`](/forms/form.md) publishes the matching entry of its `errors` map onto it. That marks the control invalid and supplies the message, which replaces the `description` while it shows.

```tsx
export const Invalid = () => (
  <Form errors={{ email: ERROR }}>
    <Input name="email" label="Email" defaultValue="not-an-email" />
  </Form>
);
```

### Controlled

Pass `value` and `onValueChange` to drive the input yourself. `onValueChange` receives the string first, not an event, with Base UI's change details second.

```tsx
export const Controlled = () => {
  const [value, setValue] = useState("");

  return (
    <Stack gap={3}>
      <Input
        label="Search"
        before={<SearchIcon />}
        placeholder="Type to search"
        value={value}
        onValueChange={setValue}
      />
      <Text size={-1} emphasis="muted">
        Value: {value || "—"}
      </Text>
    </Stack>
  );
};
```

### Uncontrolled

Leave `value` unset and the input runs itself. `defaultValue` sets where it starts.

```tsx
export const Uncontrolled = () => (
  <Input label="Search" before={<SearchIcon />} defaultValue="Design system" />
);
```

### One label over several controls

Wrap the inputs in a [`Field`](/forms/field.md) and let each keep its own `name`. The field supplies the shared label and description.

```tsx
export const Grouped = () => (
  <Field label="Full name" description="As it appears on your ID.">
    <Group gap={2} evenly w="full">
      <Input name="first-name" placeholder="First" />
      <Input name="last-name" placeholder="Last" />
    </Group>
  </Field>
);
```

### Staying focused while a request runs

Mark the input `aria-disabled` and not `disabled` while a request runs, so focus stays in the field. The slots go inert with it. A slot button pressed from the keyboard hands its focus to the input.

```tsx
export const PendingSend = () => {
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!pending) return;
    const timer = setTimeout(() => setPending(false), 2000);
    return () => clearTimeout(timer);
  }, [pending]);

  return (
    <Input
      aria-label="Message"
      placeholder="Say something"
      aria-disabled={pending}
      after={
        <Button
          size="xsmall"
          loading={pending}
          onClick={() => setPending(true)}
        >
          Send
        </Button>
      }
    />
  );
};
```

### Currency mask

`mask` formats the text as it is typed. The value is the masked string: `format` turns a number into it for the initial value, and `parse` reads the number back out.

```tsx
export const MaskedCurrency = () => {
  const [masked, setMasked] = useState(usd.format(1234.5));

  return (
    <Stack gap={3}>
      <Input
        mask={usd}
        label="Price"
        value={masked}
        onValueChange={setMasked}
      />
      <Text size={-1} emphasis="muted">
        Parsed: {String(usd.parse(masked))}
      </Text>
    </Stack>
  );
};
```

### Percent mask

`percentMask` reads the number as shown: `parse("50%")` is `50`, not `0.5`, and `format(50)` is `50%`.

```tsx
export const MaskedPercent = () => (
  <Input mask={discount} label="Discount" defaultValue={discount.format(50)} />
);
```

### Number mask

`numberMask` formats a plain number with the locale's separators.

```tsx
export const MaskedNumber = () => (
  <Input
    mask={quantity}
    label="Quantity"
    defaultValue={quantity.format(1200)}
  />
);
```

### Pattern masks

The pattern masks format text of a fixed shape, such as a phone number or a date. Put a format hint such as `MM/DD/YYYY` in `description`, not `placeholder`: a description stays visible while typing.

```tsx
export const MaskedPattern = () => (
  <Stack gap={4}>
    <Input mask={phoneMask} label="Phone number" autoComplete="tel" />
    <Input
      mask={dateMask}
      label="Date of birth"
      description="MM/DD/YYYY"
      autoComplete="bday"
    />
  </Stack>
);
```

### A mask of your own

`patternMask` builds a mask from a template. Each `#` takes a digit, each slot character takes what its pattern allows, and the rest are literals.

```tsx
export const CustomMask = () => (
  <Input
    mask={orderNumber}
    label="Order number"
    description="Two letters, then four digits"
  />
);
```

### A mask with a form library

This example wires the shape react-hook-form's `register` returns, `{ name, onChange, onBlur, ref }`, by hand. Its `onChange` reads `event.target.value`, which is the masked text.

```tsx
export const MaskedRegister = () => {
  const [value, setValue] = useState("");
  const registered = {
    name: "phone",
    onChange: (event: React.ChangeEvent<HTMLInputElement>) =>
      setValue(event.target.value),
    onBlur: () => {},
    ref: () => {},
  };

  return (
    <Stack gap={3}>
      <Input
        mask={phoneMask}
        label="Phone number"
        autoComplete="tel"
        {...registered}
      />
      <Text size={-1} emphasis="muted">
        Form value: {value || "—"}
      </Text>
    </Stack>
  );
};
```

## Props

| Prop          | Type                                         | Default    | Description                                                             |
| ------------- | -------------------------------------------- | ---------- | ----------------------------------------------------------------------- |
| `label`       | `ReactNode`                                  | none       | The label above the input.                                              |
| `description` | `ReactNode`                                  | none       | Text beneath the input. An error replaces it while it shows.            |
| `action`      | `ReactNode`                                  | none       | Content at the end of the label row.                                    |
| `size`        | `"xsmall" \| "small" \| "medium" \| "large"` | `"medium"` | The control size. Not the native character-width attribute.             |
| `variant`     | `"ghost"`                                    | filled     | `ghost` has no fill or border at rest.                                  |
| `color`       | `PaletteColor`, such as `"red"` or `"blue"`  | none       | The palette hue for the field surface.                                  |
| `w`           | `number \| "full" \| "screen" \| null`       | none       | A width in px, or the container's width.                                |
| `before`      | `ReactNode`                                  | none       | Content inside the control, before the text.                            |
| `after`       | `ReactNode`                                  | none       | Content inside the control, after the text.                             |
| `mask`        | `InputMask<unknown>`                         | none       | Formats the text as it is typed. See Masks.                             |
| `FieldProps`  | `object`                                     | none       | Props for the Field around the input, such as `validate` and `invalid`. |
| `ref`         | `Ref<HTMLInputElement>`                      | none       | A ref to the `<input>` element.                                         |

Every other prop goes to the underlying [Base UI Input](https://base-ui.com/react/components/input). Native `<input>` props (`name`, `value`, `defaultValue`, `onChange`, `onBlur`, `maxLength`, `autoComplete` and so on) land on the element itself, with or without slots.

### InputWrapper

| Prop          | Type                                         | Default        | Description                                                 |
| ------------- | -------------------------------------------- | -------------- | ----------------------------------------------------------- |
| `before`      | `ReactNode`                                  | none           | Slot content before the control.                            |
| `after`       | `ReactNode`                                  | none           | Slot content after the control.                             |
| `orientation` | `"horizontal" \| "vertical"`                 | `"horizontal"` | Places the slots beside the control, or above and below it. |
| `size`        | `"xsmall" \| "small" \| "medium" \| "large"` | `"medium"`     | The control size.                                           |
| `variant`     | `"ghost"`                                    | filled         | The surface treatment.                                      |
| `color`       | `PaletteColor`                               | none           | The palette hue for the surface.                            |
| `w`           | `number \| "full" \| "screen" \| null`       | none           | The width of the surface.                                   |
| `disabled`    | `boolean`                                    | `false`        | Whether the control is disabled. Makes the slots `inert`.   |
| `className`   | `string`                                     | none           | A class for the wrapper.                                    |
| `children`    | `ReactNode`                                  | required       | The control. It must be a direct child.                     |

### InputControl

`InputControl` takes Input's `size`, `variant`, `w`, `color`, `mask` and `ref`, and one prop of its own.

| Prop    | Type      | Default | Description                                                                                                    |
| ------- | --------- | ------- | -------------------------------------------------------------------------------------------------------------- |
| `inner` | `boolean` | `false` | Set it when the control sits inside an `InputWrapper` that renders a slot, so it paints no surface of its own. |

## Composition

### The slotted surface

`before` and `after` render through `InputWrapper`. It is exported on its own for composing the same slotted surface around another control.

- `orientation="vertical"` stacks the slots above and below the control. That is how [`Textarea`](/forms/textarea.md) gets its slots.
- The wrapper carries `size`, `w`, `variant` and `color` in both orientations. It owns the border, background, focus ring, and the invalid and disabled treatments.
- Its size steps publish `--input-wrapper-height` and `--input-wrapper-padding-x`, which the slots and the inner control read, so all three share one size source.
- With neither slot it stays mounted as a `display: contents` box that paints nothing. The control keeps its node, focus and text as a slot comes or goes.
- It does not strip anything from the control it wraps. Pass `inner` to `InputControl` whenever the wrapper renders a `before` or `after` slot, as Input does.
- It reads disabled and invalid off the control it holds and nothing deeper. A disabled button or an invalid input inside a slot leaves the field alone.

### The bare control

`InputControl` is the `<input>` on its own, with no label, description or slots. Use it when composing a [`Field`](/forms/field.md) by hand.

It is Base UI's `Input`, a `Field.Control`. Inside a `Field` it takes the field's `name` and `disabled`, falls back to its `required`, and is labelled and described by it.

## Validation

Validity comes from the surrounding [`Form`](/forms/form.md) or `Field`. Reach the field around the input through `FieldProps`, which is where `validate` and `validationMode` live.

An error owned somewhere else, such as a form library or a server response, arrives the same way:

```tsx
<Input
  label="Email"
  FieldProps={{
    invalid: true,
    ErrorProps: { match: true, children: message },
  }}
/>
```

That turns the input red and shows the message in the description's place.

## Masks

`mask` formats the text as it is typed. The number masks also rewrite it when the field is left.

- **Number masks:** `currencyMask({ currency })`, `percentMask()` and `numberMask()`. All three take `locale`, `min` and `max`. `currencyMask` requires `currency`, and the other two take `maximumFractionDigits` (default `0`). Symbols and separators come from `Intl.NumberFormat`, and so does `currencyMask`'s decimal count.
- **Pattern masks:** `phoneMask`, `ssnMask`, `einMask`, `dateMask`, `timeMask`, `creditCardMask`, `creditCardExpiryMask`, `zipCodeMask`, `zipCodeExtendedMask`, `licensePlateMask`, `ipv4Mask`, `macAddressMask` and `isbnMask`. Each has an `isValid*` validator for Field's `validate`.
- **A mask is a stable object.** Import it, or build it once at module scope or in `useMemo`. Input attaches the mask when it mounts and re-attaches whenever it receives a different mask object, so a mask built during render is torn down and attached again on every render.

[`MaskInput`](/forms/mask-input.md)'s README has the guide for moving off the old MaskInput.

### The value contract

- The value is the masked string everywhere: `value`, `defaultValue`, `onValueChange`, a form library's `onChange`, and the submitted form all carry `$1,234.50` or `(555) 123-4567`.
- Call `mask.format(...)` going in and `mask.parse(...)` coming out. The number masks parse to a number, or `null` for an empty field. The pattern masks parse to the characters typed without the literals, so `phoneMask.parse("(555) 123-4567")` is `"5551234567"`. `ipv4Mask` is the exception: its dots are typed, not literals, so `parse` returns the dotted address.
- An unmasked `defaultValue` or `value` is shown as given: `defaultValue="5555555555"` shows `5555555555`, not `(555) 555-5555`. Pass `phoneMask.format("5555555555")` instead.
- `percentMask` reads the number as shown: `parse("50%")` is `50`, not `0.5`, and `format(50)` is `50%`.
- Pasted text is read in the field's locale: `1.234,56` pasted into a de-DE EUR field is 1234.56, and `$1,234.56` pasted into a USD field is 1234.56.

### Keyboard and autofill

- The number masks ask for the numeric keypad (`decimal` when the field takes decimals, `numeric` when it does not) only when `min` is 0 or more. The iOS keypads have no minus key, so a number mask that accepts negatives, which is the default with `min` unset, sets no `inputMode` and leaves the full keyboard.
- Pass `inputMode` on `Input` to choose a keyboard yourself. It wins over the mask's.
- A mask sets only `inputMode`, the virtual keyboard to ask for. Set `autoComplete` yourself: `tel` for `phoneMask`, `cc-number` for `creditCardMask`, `cc-exp` for `creditCardExpiryMask`, `postal-code` for `zipCodeMask` and `zipCodeExtendedMask`, `bday` for a `dateMask` that asks for a birth date, and `off` for a Social Security number.

### With react-hook-form

Native props and `ref` land on the `<input>`, so react-hook-form's `register` spreads straight on: `<Input label="Email" {...register("email")} />`. With a mask, its `onChange` reads `event.target.value`, which is the masked text, so the form holds the masked string and `parse` runs at submit:

```tsx
import { useForm } from "react-hook-form";

const usd = currencyMask({ currency: "USD", min: 0 });

function PriceForm({ onSave }: { onSave: (price: number | null) => void }) {
  const { register, handleSubmit } = useForm<{ price: string }>();

  return (
    <form onSubmit={handleSubmit(({ price }) => onSave(usd.parse(price)))}>
      <Input mask={usd} label="Price" {...register("price")} />
    </form>
  );
}
```

A value written to the field from code, not typed, must already be formatted. The mask rewrites the field only on an edit and, for the number masks, when the field is left. Until then the field and the form value hold the unformatted text. With react-hook-form that covers `defaultValues`, `reset` and `setValue`: pass `usd.format(...)`, not a number or a bare string.

### Writing a mask

`patternMask(template, options)` builds a mask for text of a fixed shape.

- Each `#` in the template takes one digit.
- Each key of `slots` takes one character its pattern matches.
- Every other character is a literal. The mask writes it once a character follows it.
- Characters no slot takes are dropped, and nothing goes past the end of the template.
- `uppercase: true` uppercases typed and pasted text before the slots test it.
- The keyboard defaults to `numeric` when `slots` names no character, and to none once it names any. Pass `inputMode` to choose one.

```tsx
const orderNumber = patternMask("AA-####", {
  slots: { A: /[A-Z]/ },
  uppercase: true,
});
```

`orderNumber.parse("AB-1234")` is `"AB1234"`.

For a shape no template expresses, any object with `attach(element)` returning a cleanup, `format`, `parse` and an optional `inputMode` is an `InputMask`. See the `InputMask` type.

## Accessibility

- **A press on the surface focuses the input.** Pressing plain slot content or the wrapper's padding focuses the control, as a press on a bare input would. A press on a real control in a slot (a button, link, input, or anything with `tabindex`) stays with that control.
- **Slot controls keep their DOM order.** A control in `before` precedes the input in tab order, and one in `after` follows it.
- **A disabled input takes its slots with it.** Input makes the slots `inert` when the control is `disabled` or `aria-disabled="true"`, so their content leaves the tab order with the field. Pass `disabled` to a bare `InputWrapper` to do the same.
- **`aria-disabled` keeps focus in the field.** If a slot button has focus when the slots go inert, such as a Send button pressed from the keyboard while the app marks the input `aria-disabled` for the request, focus moves to the control and does not fall to the page. A natively `disabled` control can't take focus, so focus still leaves the field. Use `aria-disabled` when focus should stay put.
- **A format hint in `description` is announced with the field.** A description also stays visible while typing, where a `placeholder` does not.

## Gotchas

### Props and slots

- `size` is the control size used across the system, not the native character-width attribute. Set a width with `w` or a `className`.
- Input owns `label`, `description`, `action`, `name`, `required`, `disabled`, `size` and `w`, so `FieldProps` doesn't take them a second time.
- A `Button` in a slot keeps its own icon size. An icon placed directly in a slot takes the field's.
- Don't use `InputControl` inside a composite whose Base UI root already registers its own control, or the value submits twice.

### Number mask behaviour

- A character that matches the locale's grouping separator is read as grouping, not as a decimal. In a de-DE EUR field, typing `1234.5` gives `12.345 €`, which parses as 12345. Type `1234,5` for `1.234,5 €`. In en-US a typed comma groups the same way: `1234,5` gives `$12,345`. This is Maskito's behaviour and is kept on purpose.
- The number masks accept negatives unless `min` is 0 or more. With `min` at 0 or above, a typed `-` is refused.
- `currencyMask` pads the currency's decimals when the field is left, so `$5` becomes `$5.00`. Padding happens on blur only, so a form submitted with Enter before the field is left sends `$5`. `parse` reads both as 5.
- `min` and `max` clamp the value. They do not mark the field invalid. A positive value below `min` can still be typed, since it may be the start of a larger one, and is raised to `min` when the field is left. Use Field's `validate` to show a message.
- Digits are Latin only. A locale whose default numbering system is not Latin, such as `ar-EG`, is unsupported: the field shows Latin digits with that locale's separators, and `parse` reads no native-script digits.

### Pattern mask behaviour

- Backspace and Delete step over a literal or a group separator before they delete. With the caret after the `-` of `(123) 456-7890`, the first Backspace moves before it and the second deletes the `6`. With the caret before the `-`, the first Delete moves past it and the second deletes the `7`.
- `phoneMask` is a US template with no notion of a country code, so a pasted `+1 (555) 123-4567` reads the 1 as the first digit.
- `creditCardMask` holds 16 digits in groups of four, so a 19-digit card cannot be typed, while `isValidCreditCard` accepts 13 to 19 digits. Its Luhn checksum catches typos only and is no substitute for a server-side check.
- `ipv4Mask` accepts any group of one to three digits, so `999` or `001` stays as typed. `isValidIpv4` is what judges the address.
- Maskito keeps one piece of state shared by every masked field on the page, for its double-space handling. The value before the last edit, and that edit's event, stay in memory until the next edit in any masked field.

### Testing

- The masks are tested in Chromium only. Firefox and WebKit are untested, and so are mobile virtual keyboards, IME composition and browser autofill into a masked field.
- No screen reader pass has been made on masked fields. VoiceOver with Safari (macOS and iOS) and NVDA with Firefox or Chrome are untested.
- Inside this repo, Chromium runs in the real-browser suite in CI (`pnpm test:browser`), alongside happy-dom unit tests. The browser suite can run the other engines locally with `VITEST_BROWSERS=firefox,webkit` once Playwright has their binaries. No such run has been recorded.
- react-hook-form is not a dependency of the forms package, so the react-hook-form block above has no runnable twin. The `MaskedRegister` example stands in for it.
