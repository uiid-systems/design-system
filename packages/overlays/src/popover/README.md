# Popover

> A floating card anchored to a trigger. It attaches rich content to a control without taking over the page: the rest stays visible and usable.

```tsx
import { Button, Popover } from "@uiid/design-system";

<Popover trigger={<Button>Filters</Button>} title="Filters">
  Narrow the results.
</Popover>;
```

`Popover` is also exported from `@uiid/overlays`. It has the same content props as [`Dialog`](../dialog/README.md): `title`, `description`, `action`, `footer` and children. Use it for things a user interacts with, such as filters, a short form or a set of links. For short text that describes a control on hover, use [`Tooltip`](../tooltip/README.md).

## Examples

### Basic

`trigger` opens the popover on click, `title` and `description` fill the header, and the children fill the body. Leave `open` unset and the popover runs itself from the trigger. `defaultOpen` opens it on mount.

<!-- example: Default -->

### Backdrop

The open popover dims the page behind it, with the same light scrim as Select and Menu. A `modal` popover, which blocks presses on the page, dims it as much as a Dialog does. Pass `backdrop={false}` to leave the page as it is, as you would on a popover opened from inside another popover or a Dialog, where a second dim would darken the page twice.

<!-- example: Backdrop -->

### Spotlight

`spotlight` keeps an element out of the dim, which points at what the popover is about, as a step in a tour does. Pass an element, a ref, a CSS selector, or a list of them. The backdrop cuts a hole over each one, shaped to its corners, and follows it as the page scrolls or the layout moves.

<!-- example: Spotlight -->

A selector takes every element it matches, including one that mounts while the popover is open, so a data attribute can mark the targets:

```tsx
<Popover spotlight="[data-tour='publish']" title="Publish">
  …
</Popover>
```

### Positioning

`PositionerProps` takes Base UI's `side`, `align`, `sideOffset` and `collisionPadding`. The popover flips and shifts on its own to stay on screen.

<!-- example: Positioning -->

### Header

The header takes any combination of `title`, `description` and `action`.

<!-- example: HeaderVariants -->

### Footer

`footer` renders a row of actions below the body. To close the popover from a button, control it with `open` and `onOpenChange`. Here Apply closes it and Reset leaves it open, the way a filter panel usually behaves.

<!-- example: Footer -->

### Long content

Content taller than the space beside the trigger scrolls inside the body. The header and footer stay in view.

<!-- example: LongContent -->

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
| `backdrop`        | `boolean`                                                | `true`  | Dims the page behind the open popover. `false` by default when it opens on hover.       |
| `spotlight`       | `Element`, a ref, a selector, or a list of them          | none    | What stays undimmed while the popover is open.                                          |
| `RootProps`       | `PopoverRootProps`                                       | none    | Reaches the root. Use it for Base UI root props that are not listed above.              |
| `TriggerProps`    | `Omit<PopoverTriggerProps, "children">`                  | none    | Reaches the trigger. Its content is `trigger`.                                          |
| `PortalProps`     | `PopoverPortalProps`                                     | none    | Reaches the portal.                                                                     |
| `BackdropProps`   | `Omit<PopoverBackdropProps, "spotlight">`                | none    | Reaches the backdrop.                                                                   |
| `PositionerProps` | `PopoverPositionerProps`                                 | none    | Reaches the positioner: `side`, `align`, `sideOffset`, `collisionPadding`, `anchor`.    |
| `PopupProps`      | `PopoverPopupProps` without the keys Popover sets itself | none    | Reaches the popup, for `aria-label`, `finalFocus`, `className` and the like.            |

Popover wraps Base UI's [Popover](https://base-ui.com/react/components/popover). Its top-level root props are `open`, `defaultOpen`, `onOpenChange` and `modal`, the same set as Dialog and Drawer. Every other Base UI prop goes to its part through the slot props (`RootProps`, `TriggerProps`, `PortalProps`, `BackdropProps`, `PositionerProps`, `PopupProps`).

### PopoverPositioner

| Prop               | Type          | Default | Description                                        |
| ------------------ | ------------- | ------- | -------------------------------------------------- |
| `sideOffset`       | as in Base UI | `4`     | The gap between the trigger and the popup, in px.  |
| `collisionPadding` | as in Base UI | `16`    | The space kept between the popup and the viewport. |

The two are defaulted one by one, so each applies whenever `PositionerProps` doesn't set it. Every other prop goes to Base UI's Popover Positioner.

### PopoverBackdrop

`PopoverBackdrop` takes the same `spotlight` as `Popover`. Every other prop goes to Base UI's Popover Backdrop.

### PopoverPopup

`PopoverPopup` takes the same `title`, `description`, `action` and `footer` as `Popover`. Every other prop goes to Base UI's Popover Popup.

## Composition

When a slot prop isn't enough, build the popover from its exported parts. Each is a Base UI part under its own name. Nest them in this order, as `Popover` does:

| Part                | What it is                                                                  |
| ------------------- | --------------------------------------------------------------------------- |
| `PopoverRoot`       | Holds the open state. Renders no element.                                   |
| `PopoverTrigger`    | The control that opens the popover. It treats its children as `trigger` is. |
| `PopoverPortal`     | Moves the popover out of the page flow.                                     |
| `PopoverBackdrop`   | The dim behind the popup. Leave it out for a popover that does not dim.     |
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

A popover opens on click. To open it on hover as well, set it on the trigger: `TriggerProps={{ openOnHover: true }}`, with Base UI's `delay` and `closeDelay` beside it. A popover that opens on hover comes and goes with the pointer, so it draws no backdrop unless you pass `backdrop`. Base UI blocks nothing behind a `modal` popover that was opened by hover, though a backdrop you ask for there still takes the heavier cover.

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
- The backdrop is paint only. It takes no pointer events, so a press outside a non-modal popover still lands on what it hits, and the page still scrolls. `modal` is what blocks presses and locks scroll.
- `--popover-backdrop-opacity` sets the cover behind a popover and `--popover-backdrop-modal-opacity` the cover behind a modal one. In a composed tree, give `PopoverBackdrop` `data-modal` under a modal root for the heavier cover.
- `spotlight` cuts its holes with a `clip-path` on the backdrop, so a target is left undimmed inside a sticky header or any other stacking context, where lifting it above the dim with a z-index would fail. The backdrop reads the path from `--backdrop-cutout`.
- The popup shares the floating-surface motion used by Select, Combobox and Tooltip. It scales out of its anchor, not its own centre.

## Accessibility

- **A `title` names the popover.** Without one it has no accessible name, so give it one through `PopupProps={{ "aria-label": "…" }}`.
- **`modal` blocks the pointer, not the keyboard.** It stops presses and scrolling on the page behind, and the heavier dim shows that. Focus can still leave the popup, which closes it, and a screen reader can still read the page. Base UI holds focus inside a modal popover only when its `Popover.Close` part is in the popup, which Popover does not render. Use [`Dialog`](../dialog/README.md) for content that must hold focus.
- **`spotlight` is a visual cue only.** A screen reader is not told which element is spotlit, and the lighter dim is faint on a dark surface, so name the target in the popover's `title` or text and never rely on the hole alone.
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

### Spotlit targets

- `spotlight` is paint only. A spotlit element takes presses whenever the page does: always behind a non-modal popover, never behind a `modal` one, where Base UI blocks everything but the trigger.
- It needs the backdrop, so it does nothing with `backdrop={false}`, or on a popover that opens on hover unless you pass `backdrop`.
- A target inside another target is left to the outer one. Two targets that only partly overlap dim the part they share, so spotlight their common parent instead.
- The hole is the target's whole box, whether or not all of it shows. A target scrolled out of its scroll container, or under a sticky header, still cuts its hole there, over whatever covers it. Spotlight what stays in view, or close the popover when its target scrolls away.
- A selector that is not valid CSS throws, as `querySelectorAll` does.

### Scrolling

- The body scrolls the same way Dialog's does. It reaches the popup's side edges so its scrollbar sits at the surface edge, and it leaves a focus ring's reach above and below its content.
- Content added to the body later, such as options that load after the popover opens, is measured too.
- On a screen shorter than 30rem, where a pinned header and footer would leave the body almost no room, the whole popup scrolls within its cap instead.
- The body is the scroll container, so `position: sticky` inside it sticks to the body, and a scroll listener belongs on the body.
