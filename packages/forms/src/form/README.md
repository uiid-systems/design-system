# Form

> The submission boundary for a set of fields. It collects field values by name, blocks submission while any field is invalid, and puts server errors back on the right fields.

```tsx
import { Button, Form, Input, Stack } from "@uiid/design-system";

<Form onFormSubmit={(values) => save(values)}>
  <Stack gap={4}>
    <Input label="Email" name="email" required />
    <Button type="submit">Subscribe</Button>
  </Stack>
</Form>;
```

`Form` is also exported from `@uiid/forms`. To label or validate a single control, use [`Field`](../field/README.md).

## Examples

### A basic form

`Form` renders a `<form>` that is `display: contents`, so it is a submission boundary and not a layout box. Put a `Stack` or `Group` inside it to own the spacing.

<!-- example: Default -->

### Submitting and server errors

`onFormSubmit` receives the submitted values keyed by field name, so there is no `FormData` plumbing. It does not run while any field is invalid. `errors` is a map keyed by the same names, and it is how a server response gets back onto individual fields.

<!-- example: UsernamePassword -->

### Other controls

Every control in the package reports its value the same way. A text input contributes its string, a select its value and a checkbox its checked state.

<!-- example: SelectAndConfirm -->

### Validation mode

`validationMode` sets when every field in the form validates: `onSubmit` (the default), `onBlur` or `onChange`. A field's own `validationMode` still wins where it is set.

<!-- example: ValidationMode -->

## Props

Form adds no props of its own. These are the Base UI props you will use most:

| Prop             | Type                                   | Default      | Description                                                                |
| ---------------- | -------------------------------------- | ------------ | -------------------------------------------------------------------------- |
| `onFormSubmit`   | `(values, eventDetails) => void`       | none         | Called with the values keyed by field name when a valid form is submitted. |
| `errors`         | `Record<string, string \| string[]>`   | none         | Errors keyed by field name, such as those from a server response.          |
| `validationMode` | `"onSubmit" \| "onBlur" \| "onChange"` | `"onSubmit"` | When every field validates.                                                |

Every other prop goes to the underlying [Base UI Form](https://base-ui.com/react/components/form).

## Gotchas

- Form is not a layout box. Its `<form>` is `display: contents`, so spacing and width belong on a `Stack` or `Group` inside it.
- An error lands in the field's description slot. It replaces the description while it shows.
- Form holds no submit state of its own. Keep the loading, errors and success state of a real submit in your app, pass the errors back through `errors`, and drive the submit button and any status message from that state.
- A [`Button`](../../../buttons/src/button/README.md) is `type="button"` by default. Pass `type="submit"` to the one that should submit the form.
