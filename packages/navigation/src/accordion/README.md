# Accordion

> A stack of headings that each open and close a panel of content. One panel is open at a time unless you allow several.

```tsx
import { Accordion } from "@uiid/design-system";

<Accordion
  items={[
    {
      value: "shipping",
      trigger: "How long does shipping take?",
      content: "Two working days.",
    },
    {
      value: "returns",
      trigger: "Can I return an item?",
      content: "Yes, within 30 days.",
    },
  ]}
/>;
```

`Accordion` is also exported from `@uiid/navigation`. For a single panel that opens and closes, use [`Collapsible`](../../../interactive/src/collapsible/README.md).

## Examples

### Basic

Pass `items`, one per panel. Each item has a unique `value`, a `trigger` for the heading and `content` for the panel. All panels start closed.

<!-- example: Default -->

### Several open at once

`defaultValue` is an array of item values that are open on mount. `multiple` lets more than one panel stay open; without it, opening one closes the other.

<!-- example: Multiple -->

### Controlled

`value` and `onValueChange` hold the open items in your own state. The value is always an array, even when only one panel can be open.

<!-- example: Controlled -->

### With icons

An item's `icon` is drawn before its trigger label.

<!-- example: Icons -->

### Sizes

`size` is `small`, `medium` (the default) or `large`. It sets the trigger's padding and icon size, and the panel's padding to match.

<!-- example: Sizes -->

### Ghost

The default accordion sits on a card surface with a rule between items. `variant="ghost"` drops the surface and the rules.

<!-- example: Ghost -->

### Disabled

`disabled` on the Accordion locks every item. `disabled` on one item locks only that item.

<!-- example: Disabled -->

### Space between items

The root is a [`Card`](../../../cards/src/card/README.md), and the items sit in its inner container. Space them through `RootProps={{ InnerContainerProps: { gap: 2 } }}`.

<!-- example: Spaced -->

### Composed from parts

Build the accordion from its parts when the content is more than one node per item. See [Composition](#composition).

<!-- example: Composed -->

## Props

| Prop            | Type                             | Default    | Description                                                                 |
| --------------- | -------------------------------- | ---------- | --------------------------------------------------------------------------- |
| `items`         | `AccordionItemData[]`            | required   | The panels, in order.                                                       |
| `defaultValue`  | `AccordionValue`                 | none       | The item values that are open on mount. An array.                           |
| `value`         | `AccordionValue`                 | none       | The open item values, when you control them. An array.                      |
| `onValueChange` | `(value, eventDetails) => void`  | none       | Called when the open items change.                                          |
| `multiple`      | `boolean`                        | `false`    | Lets several items be open at the same time.                                |
| `disabled`      | `boolean`                        | `false`    | Disables every item.                                                        |
| `size`          | `"small" \| "medium" \| "large"` | `"medium"` | Trigger padding and icon size, and the panel padding to match.              |
| `variant`       | `"ghost"`                        | filled     | `ghost` drops the card surface and the rules between items.                 |
| `orientation`   | `"vertical" \| "horizontal"`     | none       | Passed to Base UI, which deprecates it. It no longer changes focus.         |
| `RootProps`     | `AccordionRootProps`             | none       | Props for the root.                                                         |
| `ItemProps`     | `AccordionItemProps`             | none       | Props for every item, without `value` and `disabled`, which each item sets. |
| `HeaderProps`   | `AccordionHeaderProps`           | none       | Props for every header.                                                     |
| `TriggerProps`  | `AccordionTriggerProps`          | none       | Props for every trigger, without `size`, `icon` and `children`.             |
| `PanelProps`    | `AccordionPanelProps`            | none       | Props for every panel, without `size` and `children`.                       |
| `ContentProps`  | `AccordionContentProps`          | none       | Props for the `Stack` inside every panel, without `children`.               |

`Accordion` takes no other props. Anything else goes through a slot prop to the part it belongs to. When a top-level prop and `RootProps` set the same key, the top-level prop wins.

### AccordionItemData

| Prop       | Type        | Default  | Description                             |
| ---------- | ----------- | -------- | --------------------------------------- |
| `value`    | `string`    | required | A unique identifier for the item.       |
| `trigger`  | `ReactNode` | required | The content of the trigger button.      |
| `content`  | `ReactNode` | required | The content of the panel.               |
| `icon`     | `Icon`      | none     | An icon shown before the trigger label. |
| `disabled` | `boolean`   | none     | Disables this item only.                |

## Composition

The parts are exported for building an accordion by hand. `variant` goes on `AccordionRoot`, `size` goes on each `AccordionTrigger` and `AccordionPanel`, and `icon` goes on the trigger.

```tsx
<AccordionRoot>
  <AccordionItem value="item-1">
    <AccordionHeader>
      <AccordionTrigger>Title</AccordionTrigger>
    </AccordionHeader>
    <AccordionPanel>
      <AccordionContent>Content</AccordionContent>
    </AccordionPanel>
  </AccordionItem>
</AccordionRoot>
```

| Part               | Data slot           | What it is for                                                       |
| ------------------ | ------------------- | -------------------------------------------------------------------- |
| `AccordionRoot`    | `accordion-root`    | The container and context provider. Takes `variant`.                 |
| `AccordionItem`    | `accordion-item`    | Groups a header with its panel. Takes `value` and `disabled`.        |
| `AccordionHeader`  | `accordion-header`  | The heading that labels the panel.                                   |
| `AccordionTrigger` | `accordion-trigger` | The button that opens and closes the panel. Takes `size` and `icon`. |
| `AccordionPanel`   | `accordion-panel`   | The collapsible container. Takes `size`.                             |
| `AccordionContent` | `accordion-content` | A `Stack` that carries the panel's padding and holds the content.    |

## Layout

`AccordionRoot` renders a [`Card`](../../../cards/src/card/README.md) and each `AccordionItem` renders a `Stack`. `RootProps` and `ItemProps` take their layout props (`gap`, `p`, `ax`, `ay`, `w` and so on) alongside Base UI's.

- **The root is flush and fills its container.** Its defaults are `gap={0}`, `p={0}` and `w="full"`. Pass another `w` through `RootProps` to size it, or `w: null` to release the fill.
- **Each item fills the root.** Its defaults are `w="full"` and `ax="stretch"`, so its header and panel stretch across the root. Release the width the same way through `ItemProps`.
- **`AccordionContent` is a `Stack`.** It carries the panel's padding and takes Stack's layout props, such as `gap`.

## Styling

Every trigger and panel carries a size tier, `medium` when `size` is unset. The tier tokens are the ones that take effect:

| Token                                   | Default                                      | Description                                                                                                            |
| --------------------------------------- | -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `--accordion-size-{sm,md,lg}-padding-x` | `--forms-size-{sm,md,lg}-padding-x`          | Inline padding of the trigger and the content.                                                                         |
| `--accordion-size-{sm,md,lg}-padding-y` | `0.5rem`, `0.75rem`, `1rem`                  | Block padding of the trigger. The content uses twice it.                                                               |
| `--accordion-size-{sm,md,lg}-icon-size` | `0.875rem`, `--globals-icon-size`, `1.25rem` | Height of the trigger icon and the chevron.                                                                            |
| `--accordion-size-{sm,md,lg}-font-size` | `--forms-size-{sm,md,lg}-font-size`          | Set on the trigger button. The label does not follow it: the label is a size `0` `Text`, which sets its own font size. |

These tokens are declared but always overridden, so changing them has no visible effect:

| Token                           | Default               | Why it has no effect                                                                            |
| ------------------------------- | --------------------- | ----------------------------------------------------------------------------------------------- |
| `--accordion-trigger-padding-x` | `--globals-padding-x` | The trigger's size tier sets `padding-inline` directly from `--accordion-size-*-padding-x`.     |
| `--accordion-trigger-padding-y` | `--globals-padding-y` | The trigger's size tier sets `padding-block` directly from `--accordion-size-*-padding-y`.      |
| `--accordion-panel-padding-x`   | `--globals-padding-x` | The panel's size tier redefines it from `--accordion-size-*-padding-x`.                         |
| `--accordion-panel-padding-y`   | `1.5rem`              | The panel's size tier redefines it as twice `--accordion-size-*-padding-y`.                     |
| `--accordion-panel-height`      | `2rem`                | Base UI sets its own `--accordion-panel-height` on the panel, which the height animation reads. |

## Accessibility

- **Base UI sets the ARIA attributes.** The accordion is built on the [Base UI Accordion](https://base-ui.com/react/components/accordion), which wires each trigger to its panel.
- **Each trigger is a button in the tab order.** Enter or Space toggles its panel.
- **Arrow keys do not move between triggers.** Base UI 1.9 stopped moving focus with the arrow keys, following an update to the APG guidance. Use Tab.

## Gotchas

- A `gap` on the root does not space the items. The items sit inside the Card's inner container, so a root `gap` spaces the Card's own regions (title, body, footer). Use `RootProps={{ InnerContainerProps: { gap: 2 } }}`.
- A `render` of your own on a part replaces the primitive, so layout props passed beside it reach your element as plain attributes.
- `size` cannot go through `TriggerProps` or `PanelProps`. Set it on the Accordion, which gives the same size to both.
