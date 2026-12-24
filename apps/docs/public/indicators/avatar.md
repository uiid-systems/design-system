# Avatar

> A square that stands for a person or an account. It shows their initials, or their picture once it loads. A name and a description can sit beside it.

```tsx
import { Avatar } from "@uiid/design-system";

<Avatar initials="AF" name="Adam Fratino" />;
```

`Avatar` is also exported from `@uiid/indicators`. Its `color` uses the same tint and text color as a `subtle` [`Badge`](/indicators/badge.md).

## Examples

### Initials

`initials` is required. The initials always render until an image replaces them.

```tsx
export const Default = () => <Avatar initials="AF" />;
```

### With a name

`name` puts a name beside the avatar, and `description` puts a second line under the name.

```tsx
export const WithName = () => (
  <Stack gap={4}>
    <Avatar initials="AF" name="Adam Fratino" />
    <Avatar initials="AF" name="Adam Fratino" description="Engineer" />
  </Stack>
);
```

### Vertical

`orientation="vertical"` stacks the name under the avatar and centers both. The default is `horizontal`.

```tsx
export const Vertical = () => (
  <Group gap={8}>
    <Avatar initials="AF" orientation="vertical" />
    <Avatar initials="AF" name="Adam Fratino" orientation="vertical" />
    <Avatar
      initials="AF"
      name="Adam Fratino"
      description="Engineer"
      orientation="vertical"
    />
  </Group>
);
```

### Colors

`color` takes a palette hue and tints the square.

```tsx
export const Colors = () => (
  <Group gap={2} wrap>
    {PALETTE_HUES.map((color) => (
      <Avatar
        key={color}
        color={color}
        initials={color.slice(0, 2).toUpperCase()}
      />
    ))}
  </Group>
);
```

### With an image

`src` shows a picture. It replaces the initials once it has loaded. If the image is missing or fails, the initials stay.

```tsx
export const Image = () => (
  <Stack gap={4}>
    <Avatar initials="GH" src={AVATAR_SRC} />
    <Avatar initials="GH" src={AVATAR_SRC} name="GitHub" />
    <Avatar
      initials="GH"
      src="/missing-avatar.png"
      name="GitHub"
      description="The image failed, so the initials stay"
    />
  </Stack>
);
```

### Built from parts

The parts are exported for layouts that `Avatar` does not cover. Here the initials wait 300ms before showing, so a fast image never flashes them.

```tsx
export const Composed = () => (
  <AvatarContainer gap={3}>
    <AvatarLayers color="indigo">
      <AvatarImage src={AVATAR_SRC} alt="" />
      <AvatarInitials initials="GH" delay={300} />
    </AvatarLayers>
    <Stack gap={1}>
      <AvatarName name="GitHub" />
      <AvatarDescription description="Initials wait 300ms before showing" />
    </Stack>
  </AvatarContainer>
);
```

## Props

| Prop               | Type                                           | Default        | Description                                                        |
| ------------------ | ---------------------------------------------- | -------------- | ------------------------------------------------------------------ |
| `initials`         | `string`                                       | required       | The text in the square, shown until an image loads.                |
| `src`              | `string`                                       | none           | An image shown in place of the initials once it loads.             |
| `name`             | `string`                                       | none           | A name beside the avatar.                                          |
| `description`      | `string`                                       | none           | A second line under the name. Only renders when there is a `name`. |
| `orientation`      | `"horizontal" \| "vertical"`                   | `"horizontal"` | Whether the name sits beside the avatar or under it.               |
| `color`            | `PaletteColor`, such as `"red"` or `"blue"`    | none           | The palette hue for the square.                                    |
| `ImageProps`       | `AvatarImageProps` without `src`               | none           | Props for the image. `alt` replaces the one Avatar derives.        |
| `InitialsProps`    | `AvatarInitialsProps` without `initials`       | none           | Props for the initials, such as `delay`. Takes no `children`.      |
| `NameProps`        | `AvatarNameProps` without `name`               | none           | Props for the name. Takes no `children`.                           |
| `DescriptionProps` | `AvatarDescriptionProps` without `description` | none           | Props for the description. Takes no `children`.                    |

Every other prop, including `className` and `ref`, goes to the root. The root is a [`Group`](/layout/group.md) when horizontal and a [`Stack`](/layout/stack.md) when vertical, so it takes layout props such as `gap` and `p`.

## Composition

The image is built on Base UI's [Avatar](https://base-ui.com/react/components/avatar). All six parts are exported.

| Part                | What it is                                                                                             |
| ------------------- | ------------------------------------------------------------------------------------------------------ |
| `AvatarContainer`   | The root. Lays out the square and the text, and takes `orientation`.                                   |
| `AvatarLayers`      | The square. Renders Base UI's `Avatar.Root`, which tracks whether the image has loaded. Takes `color`. |
| `AvatarImage`       | Base UI's `Avatar.Image`. An `<img>` that is mounted only once `src` has loaded.                       |
| `AvatarInitials`    | Base UI's `Avatar.Fallback`, shown until the image loads. Takes `initials` and `delay`.                |
| `AvatarName`        | The name. Takes `name`.                                                                                |
| `AvatarDescription` | The description. Takes `description`.                                                                  |

From `Avatar` itself, reach the parts through the slot props. Pass `delay` through `InitialsProps` to hold the initials back for a fast-loading image, and `onLoadingStatusChange` through `ImageProps` to follow the load:

```tsx
<Avatar initials="AF" src={src} InitialsProps={{ delay: 300 }} />
```

## Styling

- The square is `--avatar-size-md` (2.5rem) tall and at least as wide.

## Accessibility

- **The image's `alt` depends on the name.** When Avatar stands alone, the `alt` is the initials. When a `name` renders beside it, the `alt` is empty, since the name already says who it is. Pass `ImageProps={{ alt }}` to name it yourself.

## Gotchas

- `AvatarImage` and `AvatarInitials` must sit inside `AvatarLayers`, which holds the loading status they read.
- The slot props can't set what Avatar sets itself. `ImageProps` takes no `src`, and `InitialsProps`, `NameProps` and `DescriptionProps` take neither their part's text (`initials`, `name`, `description`) nor `children`.
- The container has no slot prop. Pass its props at the top level.
