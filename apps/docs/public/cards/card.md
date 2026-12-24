# Card

> A surface that groups related content. It has slots for a title, description, action, thumbnail and footer, and its children fill the body.

```tsx
import { Card } from "@uiid/design-system";

<Card title="Billing" description="Your plan and payment method.">
  You are on the Pro plan.
</Card>;
```

`Card` is also exported from `@uiid/cards`. For a card whose body folds away, use [`CollapsibleCard`](/cards/collapsible-card.md).

## Examples

### Basic

Pass `title` and `description` for the header and put the body in `children`. Every card has consistent padding, a border and a subtle shadow.

```tsx
export const Default = () => (
  <Card
    maxw={420}
    title="Card title"
    description="A short supporting description that sits beneath the title."
  >
    {BODY}
  </Card>
);
```

### Header

The header is built from any combination of `title`, `description` and `action`. Pass only the ones you need. The action sits at the top right, beside the title and description. Without a description, the title and action center on each other.

```tsx
export const HeaderVariants = () => (
  <Stack gap={4} maxw={420}>
    <Card title="Title only">{BODY}</Card>
    <Card description="Description only" />
    <Card title="Title" description="And a supporting description" />
    <Card
      title="Title and action"
      action={<Button size="xsmall">Action</Button>}
    />
    <Card
      title="Full header"
      description="Title, description, and action."
      action={<Button size="xsmall">Action</Button>}
    >
      {BODY}
    </Card>
  </Stack>
);
```

### Thumbnail

`thumbnail` renders flush above the header, for an image, illustration or chart. It fills the card's width by default. `ThumbnailProps={{ w: null }}` releases it.

```tsx
export const Thumbnail = () => (
  <Card
    maxw={320}
    title="Card with thumbnail"
    description="The thumbnail slot renders flush above the header."
    thumbnail={<Thumb />}
  >
    {BODY}
  </Card>
);
```

### Footer

`footer` sits below the body, typically a row of actions. It has no divider by default. Pass `FooterProps={{ separator: true }}` to draw one.

```tsx
export const Footer = () => (
  <Card
    maxw={420}
    title="Notification preferences"
    description="Choose how and when you'd like to be notified."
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
  </Card>
);
```

### Colors

`color` takes a palette hue. That one hue sets the background, text and border together. The default is `neutral`.

```tsx
export const ColorSurfaces = () => (
  <Group gap={3} wrap>
    {PALETTE_HUES.map((color) => (
      <HueCard key={color} color={color} />
    ))}
  </Group>
);
```

### Without padding

Padding props work as on any layout primitive. `p={0}` removes the padding, so a thumbnail can sit edge to edge. To strip the rest of the chrome for an inline placement, remove the border with `b={0}` and the shadow with `shadow={false}`.

```tsx
export const Trimmed = () => (
  <Card
    p={0}
    maxw={320}
    title="Trimmed"
    description="Padding removed so a thumbnail can sit edge-to-edge."
    thumbnail={<Thumb />}
  />
);

const HueCard = ({ color }: { color: (typeof PALETTE_HUES)[number] }) => (
  <Card
    color={color}
    title={color.charAt(0).toUpperCase() + color.slice(1)}
    maxw={320}
    description="bg, fg, and border derive from one palette hue."
    FooterProps={{ ax: "end" }}
    action={
      <Button
        size="xsmall"
        shape="square"
        variant="subtle"
        color={color}
        aria-label={`${color} settings`}
      >
        <SettingsIcon />
      </Button>
    }
    footer={
      <>
        <Button size="xsmall" variant="subtle" color={color}>
          Cancel
        </Button>
        <Button size="xsmall" color={color}>
          Submit
        </Button>
      </>
    }
  >
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus dolor ipsa
    beatae, illum iusto eos necessitatibus quibusdam sequi similique?
  </Card>
);
```

### As a link

Pass an element to `render` to change what the card renders as, such as `<a>`, `<article>` or `<button>`. An element with an `href` scales up slightly on hover. A `<button>` does not.

```tsx
export const Polymorphic = () => (
  <Card
    render={<a href="#" />}
    maxw={420}
    title="Linkable card"
    description="Rendered as <a>; gains the scale-on-hover affordance automatically."
  >
    <Text size={0} emphasis="muted">
      example.com / docs
    </Text>
  </Card>
);
```

### Filling the remaining height

`grow` makes the card take the space left in its parent, and the body takes what is left under the header. A full-height page body, such as a split view or a document viewer, then needs no `calc(100dvh - …)`. The parent has to bound its height.

```tsx
export const Grow = () => (
  <Stack gap={2} h={320} p={2} b={1} maxw={420}>
    <Text size={0} emphasis="muted">
      A bounded 320px column
    </Text>
    <Card
      grow
      title="Fills what's left"
      description="The body takes the space under the header."
    >
      {BODY}
    </Card>
  </Stack>
);
```

### Page shell

`variant="shell"` is a page's main content area. The header is the page header (title, description, actions) and `children` is the page body. It has no border, radius or shadow, and stays transparent until you pass `color`. Breadcrumbs and the sidebar sit outside the shell.

```tsx
export const Shell = () => (
  <Card
    variant="shell"
    title="Overview"
    description="Everything billed, collected, and outstanding this period."
    action={<Button size="small">Export</Button>}
  >
    <Group gap={4} evenly>
      <Card title="Billed">$128,400</Card>
      <Card title="Collected">$96,250</Card>
      <Card title="Outstanding">$32,150</Card>
    </Group>
    <Card title="Recent activity">{BODY}</Card>
  </Card>
);
```

## Props

| Prop                  | Type                            | Default     | Description                                                                          |
| --------------------- | ------------------------------- | ----------- | ------------------------------------------------------------------------------------ |
| `title`               | `ReactNode`                     | none        | The card's heading.                                                                  |
| `description`         | `ReactNode`                     | none        | Muted text under the title.                                                          |
| `action`              | `ReactNode`                     | none        | Content at the top right of the header.                                              |
| `thumbnail`           | `ReactNode`                     | none        | Content flush above the header.                                                      |
| `footer`              | `ReactNode`                     | none        | Content below the body.                                                              |
| `children`            | `ReactNode`                     | none        | The body.                                                                            |
| `variant`             | `"ghost" \| "shell"`            | none        | `ghost` removes the background, border and shadow. `shell` is a page's content area. |
| `color`               | `PaletteColor`, such as `"red"` | `"neutral"` | The palette hue for the whole surface. A shell has none until you set it.            |
| `shadow`              | `boolean`                       | `true`      | A subtle shadow. Ignored by the `ghost` and `shell` variants.                        |
| `HeaderProps`         | `GroupProps` without `children` | none        | Props for the header row.                                                            |
| `TitleProps`          | `TextProps`                     | none        | Props for the title.                                                                 |
| `DescriptionProps`    | `TextProps`                     | none        | Props for the description.                                                           |
| `ActionProps`         | `GroupProps`                    | none        | Props for the action slot.                                                           |
| `FooterProps`         | `GroupProps` plus `separator`   | none        | Props for the footer. `separator` draws a divider above it. Takes no `children`.     |
| `ThumbnailProps`      | `StackProps` without `children` | none        | Props for the thumbnail.                                                             |
| `InnerContainerProps` | `StackProps` without `children` | none        | Props for the body.                                                                  |

Every other prop goes to the card element, which is a [`Stack`](/layout/stack.md), so layout props such as `p`, `gap`, `w`, `maxw`, `grow` and `render` are passed on Card itself.

## Composition

### Slots

Every slot is optional. Use the slot props (`HeaderProps`, `TitleProps`, `DescriptionProps`, `ActionProps`, `FooterProps`, `ThumbnailProps`, `InnerContainerProps`) when the slot's own prop isn't expressive enough. They forward to the subcomponent for that slot. The card element has no slot prop: its props are passed on Card.

`FooterProps`, `ThumbnailProps` and `InnerContainerProps` take no `children`, since Card fills them from `footer`, `thumbnail` and its own `children`.

The subcomponents `CardContainer`, `CardTitle`, `CardDescription`, `CardAction`, `CardFooter` and `CardThumbnail` are exported too, for building a card by hand.

### Title

A plain-text `title` renders as an `<h3>`. A title with elements in it, such as an icon or badge beside the text, renders as a `div` row at `gap={2}`, centered vertically. Pass the pieces as a fragment and don't wrap them in your own `Group`.

That row is not a heading. When a composed title should be one, wrap its text yourself:

```tsx
<Card
  title={
    <>
      <SettingsIcon />
      <Text render={<h3 />} size={0} weight="bold">
        Settings
      </Text>
    </>
  }
/>
```

`TitleProps.render` overrides the element in either case.

### Description and action

The description renders muted at `size={-1}`, one step below the title and 1 unit under it. `DescriptionProps={{ size, weight }}` changes the type.

The title and description share a column. The action sits beside it at the top right, at least 6 units away. `HeaderProps={{ gap }}` changes that distance. The action keeps its full width, up to the width of the header.

### Shell

A shell is `w="full"` and pads at `p={6}`. Pass another `w` to size it yourself.

It spaces the header from the body, and the body's children from each other, at `gap={6}`. `p` and `gap` on Card override the container, and `InnerContainerProps={{ gap }}` overrides the body.

A plain-text title renders as an `<h2>` at `size={4}` and `weight="medium"`. It is an `<h2>` because the page's `<h1>` belongs to the page chrome outside the shell. Override it with `TitleProps={{ render: <h1 /> }}`, or `<h3 />` for a nested sub-page shell. A `size` or `weight` in `TitleProps` overrides the page-heading type the same way.

The description stays at `size={0}` and sits 3 units below the title, half the shell's gap. The title and description together cap at 720px wide.

## Styling

### Padding

`p`, `px`, `py`, `pl`, `pr`, `pt` and `pb` work as on any layout primitive. Each side takes the first source that sets it: the card's own props, then the shell's `p={6}`. An `undefined` value falls through to the next source and does not clear the side.

Card writes the resolved sides as `pt`, `pb`, `pl` and `pr`. So `p` paints through `--spacing-block` and `--spacing-inline` per side, not through `--spacing-unit`. All three are equal by default.

### CSS variables

| Variable                      | What it holds                                              |
| ----------------------------- | ---------------------------------------------------------- |
| `--card-padding-inline-start` | The card's resolved inline-start padding.                  |
| `--card-padding-inline-end`   | The card's resolved inline-end padding.                    |
| `--card-icon-size`            | The size of an unsized icon beside the title text. `1rem`. |

A child can use the padding variables to reach the card's edge without re-deriving the padding. A full-bleed rule, for example:

```css
.full-bleed {
  margin-inline: calc(-1 * var(--card-padding-inline-start))
    calc(-1 * var(--card-padding-inline-end));
}
```

## Accessibility

- **The title is the card's heading.** A plain-text title is an `<h3>`, or an `<h2>` in a shell. A composed title is a plain row, so give its text a heading element yourself when it should be one.
- **A link card shows a focus ring.** A card rendered with an `href` gets the standard focus outline, and scales on focus as it does on hover.

## Gotchas

### Slot content

- A slot mounts on what React paints, not on truthiness. `0` fills it. `false`, `""` and a list with nothing renderable in it leave no element behind, so `description={isDraft && "Draft"}` is safe.
- `children` on `TitleProps`, `DescriptionProps` or `ActionProps` replaces that slot's content only when it renders something. `false`, `""` or an empty list falls back to the slot prop.
- Because `title` is the heading, the card element takes no native `title` attribute.
- On a narrow card with a wide action, the title and description wrap into a short, tall column. They do not run under the action.

### Surface and layout

- `variant="ghost"` and `variant="shell"` are shadowless and ignore `shadow`, so neither needs `shadow={false}`.
- Stripping the padding, border and shadow leaves the background. Style it directly if you need it transparent.
- Padding set through a `className` is not reflected in `--card-padding-inline-start` and `--card-padding-inline-end`. Use the padding props.
- `grow` only works when the parent bounds its height. `InnerContainerProps={{ grow: false }}` keeps the body at its content height.

### Icons

- An icon placed directly beside the title text, with no `size`, takes `--card-icon-size`. An icon with a `size`, a class or a style keeps it. An icon inside a badge is left alone.
- `size={24}` is the exception. It is lucide's default, so it can't be told apart from no `size`, and the icon takes the card's size. Size a 24px icon with a class or style.

### In overlays

- Dialog, Drawer and Popover build their header and footer from these slots. They turn the footer `separator` on.
