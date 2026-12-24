# Popover

> A floating card anchored to a trigger. It attaches rich content to a control without taking over the page: the rest stays visible and usable.

```tsx
import { Button, Popover } from "@uiid/design-system";

<Popover trigger={<Button>Filters</Button>} title="Filters">
  Narrow the results.
</Popover>;
```

`Popover` is also exported from `@uiid/overlays`. It has the same content props as [`Dialog`](/overlays/dialog.md): `title`, `description`, `action`, `footer` and children. Use it for things a user interacts with, such as filters, a short form or a set of links. For short text that describes a control on hover, use [`Tooltip`](/overlays/tooltip.md).

## Examples

### Basic

`trigger` opens the popover on click, `title` and `description` fill the header, and the children fill the body. Leave `open` unset and the popover runs itself from the trigger. `defaultOpen` opens it on mount.

```tsx
export const Default = () => (
  <Popover
    trigger={<Button>Open popover</Button>}
    title="Popover title"
    description="Anchored to the trigger and repositioned to stay on screen."
  >
    {BODY}
  </Popover>
);
```

### Positioning

`PositionerProps` takes Base UI's `side`, `align`, `sideOffset` and `collisionPadding`. The popover flips and shifts on its own to stay on screen.

```tsx
export const Positioning = () => (
  <Group gap={2}>
    {SIDES.map((side) => (
      <Popover
        key={side}
        trigger={<Button>{side}</Button>}
        PositionerProps={{ side }}
        title={`Side: ${side}`}
      >
        Flips to the opposite side when there isn&apos;t room.
      </Popover>
    ))}
  </Group>
);
```

### Header

The header takes any combination of `title`, `description` and `action`.

```tsx
export const HeaderVariants = () => (
  <Group gap={2}>
    <Popover trigger={<Button>Title only</Button>} title="Title only">
      {BODY}
    </Popover>
    <Popover
      trigger={<Button>Full header</Button>}
      title="Full header"
      description="Title, description, and action."
      action={<Button size="xsmall">Action</Button>}
    >
      {BODY}
    </Popover>
  </Group>
);
```

### Footer

`footer` renders a row of actions below the body. To close the popover from a button, control it with `open` and `onOpenChange`. Here Apply closes it and Reset leaves it open, the way a filter panel usually behaves.

```tsx
export const Footer = () => {
  const [open, setOpen] = useState(false);

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      trigger={<Button>Filters</Button>}
      title="Filters"
      description="Narrow the results."
      footer={
        <Group gap={2} ax="end" w="full">
          <Button size="small" variant="subtle">
            Reset
          </Button>
          <Button size="small" onClick={() => setOpen(false)}>
            Apply
          </Button>
        </Group>
      }
    >
      {BODY}
    </Popover>
  );
};
```

### Long content

Content taller than the space beside the trigger scrolls inside the body. The header and footer stay in view.

```tsx
export const LongContent = () => (
  <Popover
    trigger={<Button>Filters</Button>}
    title="Filters"
    description="Narrow the results."
    footer={
      <Group gap={2} ax="end" w="full">
        <Button size="small">Apply</Button>
      </Group>
    }
  >
    <Stack gap={3}>
      <Group>
        <Button size="small" variant="subtle">
          Select all
        </Button>
      </Group>
      {Array.from({ length: 24 }, (_, index) => (
        <Text key={index}>Filter option {index + 1}</Text>
      ))}
      <Group>
        <Button size="small" variant="subtle">
          Clear all
        </Button>
      </Group>
    </Stack>
  </Popover>
);
```

## Props

| Prop              | Type                                                     | Default | Description                                                                             |
| ----------------- | -------------------------------------------------------- | ------- | --------------------------------------------------------------------------------------- |
| `trigger`         | `ReactNode \| ((state) => ReactNode)`                    | none    | What opens the popover. An element is used as it is. A string or a function is wrapped. |
| `title`           | `ReactNode`                                              | none    | The heading. It names the popover.                                                      |
| `description`     | `ReactNode`                                              | none    | Supporting text under the title.                                                        |
| `action`          | `ReactNode`                                              | none    | Header content beside the title.                                                        |
| `footer`          | `ReactNode`                                              | none    | A row below the body, for actions.                                                      |
| `children`        | `ReactNode`                                              | none    | The body.                                                                               |
| `open`            | `boolean`                                                | none    | Controls the open state.                                                                |
| `defaultOpen`     | `boolean`                                                | `false` | The open state on mount, when uncontrolled.                                             |
| `onOpenChange`    | `(open, eventDetails) => void`                           | none    | Called when the popover opens or closes.                                                |
| `modal`           | `boolean \| "trap-focus"`                                | `false` | Base UI's `modal`: whether the page behind is blocked while the popover is open.        |
| `RootProps`       | `PopoverRootProps`                                       | none    | Reaches the root. Use it for Base UI root props that are not listed above.              |
| `TriggerProps`    | `Omit<PopoverTriggerProps, "children">`                  | none    | Reaches the trigger. Its content is `trigger`.                                          |
| `PortalProps`     | `PopoverPortalProps`                                     | none    | Reaches the portal.                                                                     |
| `BackdropProps`   | `PopoverBackdropProps`                                   | none    | Reaches the backdrop.                                                                   |
| `PositionerProps` | `PopoverPositionerProps`                                 | none    | Reaches the positioner: `side`, `align`, `sideOffset`, `collisionPadding`, `anchor`.    |
| `PopupProps`      | `PopoverPopupProps` without the keys Popover sets itself | none    | Reaches the popup, for `aria-label`, `finalFocus`, `className` and the like.            |

Popover wraps Base UI's [Popover](https://base-ui.com/react/components/popover). Its top-level root props are `open`, `defaultOpen`, `onOpenChange` and `modal`, the same set as Dialog and Drawer. Every other Base UI prop goes to its part through the slot props (`RootProps`, `TriggerProps`, `PortalProps`, `BackdropProps`, `PositionerProps`, `PopupProps`).

### PopoverPositioner

| Prop               | Type          | Default | Description                                        |
| ------------------ | ------------- | ------- | -------------------------------------------------- |
| `sideOffset`       | as in Base UI | `4`     | The gap between the trigger and the popup, in px.  |
| `collisionPadding` | as in Base UI | `16`    | The space kept between the popup and the viewport. |

The two are defaulted one by one, so each applies whenever `PositionerProps` doesn't set it. Every other prop goes to Base UI's Popover Positioner.

### PopoverPopup

`PopoverPopup` takes the same `title`, `description`, `action` and `footer` as `Popover`. Every other prop goes to Base UI's Popover Popup.

## Composition

When a slot prop isn't enough, build the popover from its exported parts. Each is a Base UI part under its own name. Nest them in this order, as `Popover` does:

| Part                | What it is                                                                  |
| ------------------- | --------------------------------------------------------------------------- |
| `PopoverRoot`       | Holds the open state. Renders no element.                                   |
| `PopoverTrigger`    | The control that opens the popover. It treats its children as `trigger` is. |
| `PopoverPortal`     | Moves the popover out of the page flow.                                     |
| `PopoverBackdrop`   | A layer behind the popup.                                                   |
| `PopoverPositioner` | Places the popup against its anchor. Keeps Popover's default offsets.       |
| `PopoverPopup`      | The surface, rendered as a `Card`.                                          |

## Triggers

An element passed as `trigger` becomes the trigger itself. A string or a function is content: Popover renders it inside its own focusable trigger. `PopoverTrigger` treats its children the same way.

A function follows the open state. It receives Base UI's trigger state (`open`, `disabled`), the same object its `render` function gets, and re-renders as the state changes.

```tsx
<Popover trigger={({ open }) => <Text>{open ? "Hide" : "Show"} filters</Text>}>
  …
</Popover>
```

A component element can't be inspected before it renders, so it is taken to be a button. Pass `nativeButton={false}` for one that isn't, such as a static `Text`.

```tsx
<Popover trigger={<Text>Filters</Text>} TriggerProps={{ nativeButton: false }}>
  …
</Popover>
```

A `render` of your own, through `TriggerProps`, replaces the trigger element as it does in Base UI. The trigger renders inside it, and `nativeButton` is yours to set.

### Opening on hover

A popover opens on click. To open it on hover as well, set it on the trigger: `TriggerProps={{ openOnHover: true }}`, with Base UI's `delay` and `closeDelay` beside it.

### Opening from elsewhere

Leave `trigger` out and no trigger is rendered at all: no placeholder and no empty tab stop. Use this for one popover shared by many openers, such as a list of rows that each open the same details. Control `open` and set it from whichever control was pressed. Anchor the popup to that control with `PositionerProps.anchor`, because Base UI positions the popup against the trigger by default and here there is none. Point `PopupProps.finalFocus` at the same control so focus returns to it on close.

```tsx
const [open, setOpen] = useState(false);
const opener = useRef<HTMLElement | null>(null);

<Button
  onClick={(event) => {
    opener.current = event.currentTarget;
    setOpen(true);
  }}
>
  View
</Button>

<Popover
  open={open}
  onOpenChange={setOpen}
  PositionerProps={{ anchor: opener }}
  PopupProps={{ finalFocus: opener }}
  title="Details"
>
  …
</Popover>
```

A `render` of your own through `TriggerProps` still counts as a trigger, with or without `trigger`.

## Styling

- The popup is no wider than `--popover-max-width` (40rem) or the width Base UI's positioner leaves (`--available-width`), whichever is smaller. A long line wraps on a narrow screen and does not run off it.
- The popup is capped at the height the positioner leaves beside the trigger (`--available-height`, less `collisionPadding`). A filter list taller than that scrolls inside the body and does not run off screen.
- The popup shares the floating-surface motion used by Select, Combobox and Tooltip. It scales out of its anchor, not its own centre.

## Accessibility

- **A `title` names the popover.** Without one it has no accessible name, so give it one through `PopupProps={{ "aria-label": "…" }}`.
- **A popover is reachable where a tooltip is not.** Popover is click-triggered, focusable, and can contain controls. Tooltip is hover-triggered, holds plain text, and can't be reached by touch. Anything a user must read or act on belongs in a popover.
- **An overflowing body is a tab stop,** so the keyboard can scroll it. It is also a region named by the title. An untitled popover's body stays a plain tab stop.
- **A string or function trigger is a button.** It renders as a focusable `<span role="button">`. A `<button>` or `Button` element keeps its native button semantics, and any other tag (`<span>`, `<div>`) gets `role="button"` and keyboard handling from Base UI.
- **A component trigger that isn't a button needs `nativeButton={false}`.** Without it Base UI warns, and the trigger is neither announced as a button nor opened by Enter and Space.

## Gotchas

### Trigger elements

- A function trigger is a button whatever it returns, because Popover owns the element around it. Don't return a `Button` from one, which nests a button inside a button. For a `Button` whose label follows the state, control `open` instead.

### Controlled state

- When a top-level prop and `RootProps` set the same key, the top-level prop wins.
- `onOpenChange` is the one exception. `RootProps.onOpenChange` and the top-level `onOpenChange` both run, `RootProps` first, and cancelling the change in the first skips the second.
- `TriggerProps` and `PopupProps` take none of the keys Popover sets itself. The trigger's content is `trigger`, and `title`, `description`, `action`, `footer` and `children` are top-level props. Passing one through the slot is a type error, and at runtime the top-level value wins.

### Scrolling

- The body scrolls the same way Dialog's does. It reaches the popup's side edges so its scrollbar sits at the surface edge, and it leaves a focus ring's reach above and below its content.
- Content added to the body later, such as options that load after the popover opens, is measured too.
- On a screen shorter than 30rem, where a pinned header and footer would leave the body almost no room, the whole popup scrolls within its cap instead.
- The body is the scroll container, so `position: sticky` inside it sticks to the body, and a scroll listener belongs on the body.
