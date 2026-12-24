# CollapsibleCard

> A card whose body folds away behind a chevron in its title. When it is closed, only the header and footer show.

```tsx
import { CollapsibleCard } from "@uiid/design-system";

<CollapsibleCard title="Shipping address">
  221B Baker Street, London
</CollapsibleCard>;
```

`CollapsibleCard` is also exported from `@uiid/cards`. It takes every [`Card`](/cards/card.md) prop. For disclosure that isn't a card, such as a single expandable row, use [`Collapsible`](/interactive/collapsible.md). For a group of them, use [`Accordion`](/navigation/accordion.md).

## Examples

### Basic

`title` is required. It is what a closed card still shows, and it names the chevron for assistive technology. The card starts closed and the chevron toggles it.

```tsx
export const Default = () => (
  <CollapsibleCard maxw={420} title="Collapsible card">
    {BODY}
  </CollapsibleCard>
);
```

### Open by default

`defaultOpen` starts the card open and lets it manage its own state from there.

```tsx
export const DefaultOpen = () => (
  <CollapsibleCard maxw={420} title="Starts open" defaultOpen>
    {BODY}
  </CollapsibleCard>
);
```

### With a full header and footer

`description`, `action` and `footer` work as on Card. The header and footer stay in view while the body collapses, and the action stays independently clickable.

```tsx
export const FullHeader = () => (
  <CollapsibleCard
    maxw={420}
    defaultOpen
    title="Notification preferences"
    description="The header and footer stay in view while the body collapses."
    action={<Button size="xsmall">Action</Button>}
    footer={
      <Group gap={2} ax="end" w="full">
        <Button size="small" variant="subtle">
          Cancel
        </Button>
        <Button size="small">Save</Button>
      </Group>
    }
  >
    {BODY}
  </CollapsibleCard>
);
```

### Controlled

Pass `open` and `onOpenChange` to drive the open state from elsewhere.

```tsx
export const Controlled = () => {
  const [open, setOpen] = useState(false);

  return (
    <Stack gap={3} maxw={420} ax="start">
      <Button size="small" variant="subtle" onClick={() => setOpen(!open)}>
        {open ? "Collapse" : "Expand"} from outside
      </Button>
      <CollapsibleCard
        w="full"
        title="Controlled"
        open={open}
        onOpenChange={setOpen}
      >
        {BODY}
      </CollapsibleCard>
    </Stack>
  );
};
```

### Stacked

Several cards can stack on a page without all taking their full height. `disabled` keeps the chevron focusable but inert, and dims the card.

```tsx
export const Stacked = () => (
  <Stack gap={3} maxw={420}>
    <CollapsibleCard title="Billing" defaultOpen>
      {BODY}
    </CollapsibleCard>
    <CollapsibleCard title="Shipping">{BODY}</CollapsibleCard>
    <CollapsibleCard title="Disabled" disabled>
      {BODY}
    </CollapsibleCard>
  </Stack>
);
```

### Clickable header

`clickableHeader` makes the whole header toggle the card: the title, the description, empty space and a non-interactive `action` such as a badge. Buttons, links and inputs in the header keep their own click. Hovering anywhere in the header underlines the title and shows the chevron's hover state and a pointer.

```tsx
export const ClickableHeader = () => {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);

  return (
    <Stack gap={3} maxw={420}>
      <CollapsibleCard
        w="full"
        clickableHeader
        title="Click anywhere in the header"
        description="The title, this description and the empty space all toggle the card. The button keeps its own click."
        ActionProps={{ ay: "center", gap: 2 }}
        action={
          <Button size="xsmall" onClick={() => setCount1((count) => count + 1)}>
            Count: {count1}
          </Button>
        }
      >
        {BODY}
      </CollapsibleCard>
      <CollapsibleCard
        w="full"
        clickableHeader
        disabled
        title="Disabled"
        action={
          <Button size="xsmall" onClick={() => setCount2((count) => count + 1)}>
            Count: {count2}
          </Button>
        }
      >
        {BODY}
      </CollapsibleCard>
    </Stack>
  );
};
```

### Keeping the body mounted

While closed, the body unmounts. `keepMounted` hides it instead, so its state survives collapsing, such as the values in a form's inputs.

```tsx
export const KeepMounted = () => (
  <CollapsibleCard maxw={420} title="Keeps its state" keepMounted defaultOpen>
    <input aria-label="Name" placeholder="Type, collapse, then expand" />
  </CollapsibleCard>
);
```

### Colors

The chevron takes the card's `color` as a solid fill of that hue. Without a `color` it takes the page's foreground shade.

```tsx
export const Colors = () => (
  <Group gap={3} wrap>
    {PALETTE_HUES.map((color) => (
      <CollapsibleCard
        key={color}
        color={color}
        maxw={260}
        title={color.charAt(0).toUpperCase() + color.slice(1)}
        defaultOpen
      >
        The chevron takes the card's color.
      </CollapsibleCard>
    ))}
  </Group>
);
```

## Props

| Prop                  | Type                                         | Default | Description                                                                             |
| --------------------- | -------------------------------------------- | ------- | --------------------------------------------------------------------------------------- |
| `title`               | `ReactNode`                                  | none    | Required. What a closed card still shows, and the chevron's accessible name.            |
| `defaultOpen`         | `boolean`                                    | `false` | Starts open when uncontrolled.                                                          |
| `open`                | `boolean`                                    | none    | The controlled open state.                                                              |
| `onOpenChange`        | `(open, eventDetails) => void`               | none    | Called with the next open state and Base UI's event details.                            |
| `disabled`            | `boolean`                                    | `false` | Keeps the chevron focusable but inert, dims the card and makes `action` inert.          |
| `keepMounted`         | `boolean`                                    | `false` | Hides the closed body instead of unmounting it, so its state survives.                  |
| `clickableHeader`     | `boolean`                                    | `false` | The whole header toggles the card, not just the chevron.                                |
| `TitleProps`          | `TextProps` without `children`               | none    | Props for the title row. The title's content only comes from `title`.                   |
| `InnerContainerProps` | `StackProps` without `render` and `children` | none    | Props for the body. The body is the collapsible panel, so its `render` target is fixed. |

Every other prop is a [`Card`](/cards/card.md) prop and works the same: `description`, `action`, `footer`, `thumbnail`, `color`, `variant`, `shadow`, the other slot props, and the layout props that go to the card element.

## Composition

### The chevron

The chevron is built in. It is a solid 20px square [`Button`](/buttons/button.md) leading the title. It points right while closed and turns down once open. Hovering it adds a soft ring of the same color.

It is the only trigger. By default the rest of the header, including an `action`, stays independently clickable.

### The title

The chevron sits beside the title and not inside it, so the title text alone is the card's `<h3>`.

`TitleProps` goes to the title row, which holds the chevron and the `<h3>`. `size` and `weight` also size the `<h3>`, and `shade` reaches it by inheritance. `render` swaps the row's element but keeps the chevron and `<h3>` inside it.

### Built on Base UI

CollapsibleCard is built on Base UI's [Collapsible](https://base-ui.com/react/components/collapsible). The card container is its root, the body is its panel and the chevron is its trigger.

`InnerContainerProps` still forwards to the body, except `render`, which the panel owns, and `children`, which come from the card's own `children`.

## Styling

- The open state is on the card container as `data-open` or `data-closed`, for styling either state.
- A disabled card has `data-disabled` on the container.
- While closed, the body's container gap goes with it, so the card shrinks to its header and `footer`.
- With `clickableHeader`, the chevron's hit area stretches over the whole header. Interactive content in the header sits above the stretch.

## Accessibility

- **The chevron is a button named by the title.** It is labelled by the title's `<h3>`, and Base UI wires its `aria-expanded` and `aria-controls` for you.
- **`clickableHeader` does not change the trigger.** The chevron stays the only trigger, so keyboard focus, the focus ring and what assistive technology announces are the same with or without it.
- **A disabled card's chevron stays focusable.** It is inert, and the `action` slot is made `inert`, so nothing in it can be clicked or focused. The card can't disable each control you put in `action`, so it takes the whole slot out of reach.
- **`inert` also hides a disabled card's `action` from assistive technology.** A badge or status in `action` goes unannounced while the card is disabled. Anything that must stay announced belongs in the title or description.

## Gotchas

### Header

- `clickableHeader` makes header text unselectable. A press on the title or description lands on the chevron, so the text can't be drag-selected or copied. Leave it off where people copy from the header.
- With `clickableHeader`, a click on a disabled control in `action` toggles the card. A disabled control turns off its own pointer events, so the click falls through to the stretched chevron.
- Don't render a heading through `TitleProps.render`. The row holds the chevron and the `<h3>`, so that would nest a heading inside a heading.
- `TitleProps` takes no `children`. Set the title's content with `title`.

### Disabled

- Don't dim a disabled card's `action` yourself. The whole card already dims, so your own opacity compounds with it.

### Footer and body

- The `footer` doesn't collapse. Content that should fold away with the body, like a step's navigation, goes at the end of `children`.
- Without `keepMounted`, anything in the body loses its state each time the card closes.

### Icons

- An icon placed directly in `title`, with no `size`, takes `--card-icon-size`, as in a Card title. An icon with a `size`, a class or a style keeps it. An icon inside a badge is left alone, and so is the chevron's icon.
- `size={24}` is lucide's default, so it can't be told apart from no `size`, and the icon takes the card's size. Size a 24px icon with a class or style.
