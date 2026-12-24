# Checkbox

> A single on/off box with its label row built in. Pass a label and a description and it renders a full field row. Pass neither and it renders only the box.

```tsx
import { Checkbox } from "@uiid/design-system";

<Checkbox label="Email me about product updates" />;
```

`Checkbox` is also exported from `@uiid/forms`. Use it for one independent option. For a set of related options, use [`CheckboxGroup`](../checkbox-group/README.md).

## Examples

### Label

`label` puts text beside the box, so you don't compose a `Field` by hand.

<!-- example: Default -->

### Description

`description` adds a second line under the label.

<!-- example: WithDescription -->

### Sizes

`size` is `xsmall`, `small`, `medium` (the default) or `large`. These are the same steps the other form controls use.

<!-- example: Sizes -->

### Colors

`color` takes a palette hue. The hue fills the checked box only, so an unchecked box stays neutral.

<!-- example: Colors -->

### Bordered and reversed

`bordered` draws the row as a control surface. `reversed` puts the box after the label.

<!-- example: Bordered -->

### Hidden indicator

`hideIndicator` hides the box from sight. It stays in the accessibility tree, so the row still reads and toggles as a checkbox.

<!-- example: HideIndicator -->

### Indeterminate

`indeterminate` shows a partial selection. Use it for a "select all" box above a list where only some children are checked.

<!-- example: Indeterminate -->

### Required

`required` marks the checkbox as required.

<!-- example: Required -->

### Disabled and read-only

`disabled` and `readOnly` both stop the box from changing.

<!-- example: Disabled -->

### Invalid

Validity comes from the surrounding [`Form`](../form/README.md) or [`Field`](../field/README.md). Give the checkbox a `name` and a `Form` publishes the matching entry of its `errors` map onto it. The error takes the description's place while it shows, and the description comes back once it clears.

<!-- example: Invalid -->

### Controlled

Pass `checked` and `onCheckedChange` to drive the box yourself.

<!-- example: Controlled -->

### Uncontrolled

Leave `checked` unset and the box runs itself. `defaultChecked` sets where it starts.

<!-- example: Uncontrolled -->

## Props

| Prop             | Type                                         | Default    | Description                                                                         |
| ---------------- | -------------------------------------------- | ---------- | ----------------------------------------------------------------------------------- |
| `label`          | `ReactNode`                                  | none       | The text beside the box.                                                            |
| `description`    | `ReactNode`                                  | none       | A second line under the label. An error replaces it while it shows.                 |
| `size`           | `"xsmall" \| "small" \| "medium" \| "large"` | `"medium"` | The control size.                                                                   |
| `color`          | `PaletteColor`, such as `"red"` or `"blue"`  | none       | The palette hue of the checked box.                                                 |
| `bordered`       | `boolean`                                    | `false`    | Draws the row as a control surface.                                                 |
| `reversed`       | `boolean`                                    | `false`    | Puts the box after the label.                                                       |
| `indeterminate`  | `boolean`                                    | `false`    | Shows a partial selection.                                                          |
| `hideIndicator`  | `boolean`                                    | `false`    | Hides the box visually and keeps it in the accessibility tree.                      |
| `FieldProps`     | `object`                                     | none       | Props for the row. It also takes `LabelProps`, `DescriptionProps` and `ErrorProps`. |
| `IndicatorProps` | `object`                                     | none       | Props for the indicator inside the box.                                             |

Every other prop, such as `name`, `checked`, `onCheckedChange`, `required`, `disabled` and `readOnly`, goes to the underlying [Base UI Checkbox](https://base-ui.com/react/components/checkbox).

## Gotchas

- `FieldProps` and `IndicatorProps` are for when a top-level prop isn't expressive enough. `FieldProps` takes no `label`, `description`, `size`, `reversed` or `bordered`, which are set on Checkbox itself, and no `children`, since the row holds the checkbox. `IndicatorProps` takes no `indeterminate` for the same reason.
- `LabelProps` and `DescriptionProps` inside `FieldProps` take no `children`. Their content is `label` and `description`.
