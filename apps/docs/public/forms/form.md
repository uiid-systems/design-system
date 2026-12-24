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

`Form` is also exported from `@uiid/forms`. To label or validate a single control, use [`Field`](/forms/field.md).

## Examples

### A basic form

`Form` renders a `<form>` that is `display: contents`, so it is a submission boundary and not a layout box. Put a `Stack` or `Group` inside it to own the spacing.

```tsx
export const Default = () => (
  <Form>
    <Stack gap={4} w={FORM_WIDTH}>
      <Input
        label="Email"
        name="email"
        placeholder="you@example.com"
        required
      />
      <Button type="submit">Subscribe</Button>
    </Stack>
  </Form>
);
```

### Submitting and server errors

`onFormSubmit` receives the submitted values keyed by field name, so there is no `FormData` plumbing. It does not run while any field is invalid. `errors` is a map keyed by the same names, and it is how a server response gets back onto individual fields.

```tsx
export const UsernamePassword = () => {
  const { formKey, errors, loading, succeeded, onFormSubmit, onReset } =
    useSubmission(validateCredentials);

  return (
    <Form key={formKey} errors={errors} onFormSubmit={onFormSubmit}>
      <Stack gap={4} w={FORM_WIDTH}>
        <Credentials />
        <Actions loading={loading} onReset={onReset} submitLabel="Sign up" />
        {succeeded && (
          <Text size={-1} color="green">
            Account created.
          </Text>
        )}
      </Stack>
    </Form>
  );
};
```

### Other controls

Every control in the package reports its value the same way. A text input contributes its string, a select its value and a checkbox its checked state.

```tsx
export const SelectAndConfirm = () => {
  const { formKey, errors, loading, succeeded, onFormSubmit, onReset } =
    useSubmission(validateSelection);

  return (
    <Form key={formKey} errors={errors} onFormSubmit={onFormSubmit}>
      <Stack gap={4} w={FORM_WIDTH}>
        <Select
          label="Typeface"
          name="font"
          placeholder="Select a typeface"
          items={MOCK_SELECT_ITEMS}
          required
        />
        <Checkbox label="I confirm my selection" name="confirmed" />
        <Actions
          loading={loading}
          onReset={onReset}
          submitLabel="Save preferences"
        />
        {succeeded && (
          <Text size={-1} color="green">
            Preferences saved.
          </Text>
        )}
      </Stack>
    </Form>
  );
};
```

### Validation mode

`validationMode` sets when every field in the form validates: `onSubmit` (the default), `onBlur` or `onChange`. A field's own `validationMode` still wins where it is set.

```tsx
export const ValidationMode = () => (
  <Group gap={8} ay="start">
    <Form validationMode="onSubmit">
      <Stack gap={4} w={220}>
        <Input label="On submit" name="a" type="email" required />
        <Button type="submit" size="small">
          Submit
        </Button>
      </Stack>
    </Form>
    <Form validationMode="onBlur">
      <Stack gap={4} w={220}>
        <Input label="On blur" name="b" type="email" required />
        <Button type="submit" size="small">
          Submit
        </Button>
      </Stack>
    </Form>
    <Form validationMode="onChange">
      <Stack gap={4} w={220}>
        <Input label="On change" name="c" type="email" required />
        <Button type="submit" size="small">
          Submit
        </Button>
      </Stack>
    </Form>
  </Group>
);
```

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
- A [`Button`](/buttons/button.md) is `type="button"` by default. Pass `type="submit"` to the one that should submit the form.
