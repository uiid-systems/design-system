# Drawer

> A panel anchored to an edge of the screen. Touch users can drag it away, and a bottom sheet can rest partway open at snap points.

```tsx
import { Button, Drawer } from "@uiid/design-system";

<Drawer trigger={<Button>Open details</Button>} title="Details">
  The panel's content.
</Drawer>;
```

`Drawer` is also exported from `@uiid/overlays`. It has the same content props as [`Dialog`](../dialog/README.md): `title`, `description`, `action`, `footer` and children. For a centered modal, use `Dialog`. For something attached to a control that doesn't block the page, use [`Popover`](../popover/README.md).

## Examples

### Basic

`trigger` opens the drawer, `title` and `description` fill the header, and the children fill the body. Leave `open` unset and the drawer runs itself from the trigger. Drag the panel toward its edge to dismiss it.

<!-- example: Default -->

### Edges

`swipeDirection` is `up`, `down` (the default), `left` or `right`. It sets both the edge the panel enters from and the direction a swipe dismisses it. The default is a bottom sheet.

<!-- example: SwipeDirections -->

### Snap points

`snapPoints` lets the panel rest partway open. A value from 0 to 1 is a fraction of the viewport (`0.3`), a number above 1 is pixels (`400`), and a string is a CSS length (`"30rem"`).

<!-- example: SnapPoints -->

### Non-modal

With `modal={false}` the page behind stays scrollable and clickable. `modal="trap-focus"` traps focus without locking scroll.

<!-- example: NonModal -->

### Header

The header takes any combination of `title`, `description` and `action`. Every drawer also has a close button in its header, after any `action`: an icon-only ghost `Button` named "Close", the same as Dialog's.

<!-- example: HeaderVariants -->

### Footer

`footer` renders below the body, separated by a divider. A button that only dismisses, such as Cancel, is `DrawerClose`: a subtle `Button` that closes the drawer itself, so the drawer can stay uncontrolled. A button that does work first, like Save, controls `open` with `open` and `onOpenChange` instead. Text in the body stays selectable, and dragging it doesn't start a swipe.

<!-- example: Footer -->

### While work is pending

Set `pending` while a request started from the drawer is in flight. Escape, a backdrop click, a swipe toward the edge, the header close button and every `DrawerClose` then can't close the drawer, and the close controls render disabled. A canceled swipe springs back to where it started. Setting `open` to false still closes it, so a submit can close on success without clearing `pending` first.

<!-- example: Pending -->

### Without a close button

`hideCloseButton` leaves the header close button out. Use it only when the user must act before leaving, and give the footer the button that closes it. Escape, a backdrop click and a swipe still close the drawer.

<!-- example: HideCloseButton -->

### Long content

Content taller than the panel scrolls inside the body. The header and the footer's actions stay in view. A side panel and a bottom sheet scroll the same way.

<!-- example: LongContent -->

### Opening from elsewhere

Leave `trigger` out and no trigger is rendered at all: no placeholder and no empty tab stop. Use this for one drawer shared by many openers, such as a list of rows that each open the same detail view. Control `open`, set it from whichever control was pressed, and point `PopupProps.finalFocus` at that control so focus returns to it.

<!-- example: OpenedFromElsewhere -->

### Swipe to open

`DrawerSwipeArea` is an invisible area that opens the drawer on a swipe from the edge it enters from. `Drawer` renders none, so compose the parts and place the area yourself. Here it is a narrow strip fixed to the right edge.

<!-- example: SwipeArea -->

## Props

| Prop                | Type                                                   | Default  | Description                                                                                  |
| ------------------- | ------------------------------------------------------ | -------- | -------------------------------------------------------------------------------------------- |
| `trigger`           | `ReactNode \| ((state) => ReactNode)`                  | none     | What opens the drawer. An element is used as it is. A string or a function is wrapped.       |
| `title`             | `ReactNode`                                            | none     | The heading. It names the drawer.                                                            |
| `description`       | `ReactNode`                                            | none     | Supporting text under the title.                                                             |
| `action`            | `ReactNode`                                            | none     | Header content before the close button.                                                      |
| `footer`            | `ReactNode`                                            | none     | A row below the body, for actions.                                                           |
| `children`          | `ReactNode`                                            | none     | The body.                                                                                    |
| `swipeDirection`    | `"up" \| "down" \| "left" \| "right"`                  | `"down"` | The edge the panel enters from, and the direction a swipe dismisses it.                      |
| `snapPoints`        | `(number \| string)[]`                                 | none     | Where the panel can rest: viewport fractions, pixel values or CSS lengths.                   |
| `snapPoint`         | `number \| string \| null`                             | none     | The current snap point, when controlled.                                                     |
| `defaultSnapPoint`  | `number \| string \| null`                             | none     | The snap point on open, when uncontrolled.                                                   |
| `onSnapPointChange` | `(snapPoint, eventDetails) => void`                    | none     | Called when the panel settles on another snap point.                                         |
| `modal`             | `boolean \| "trap-focus"`                              | `true`   | `false` keeps the page live behind the panel. `"trap-focus"` traps focus but leaves scroll.  |
| `hideCloseButton`   | `boolean`                                              | `false`  | Leaves out the header close button.                                                          |
| `pending`           | `boolean`                                              | `false`  | Blocks every way of closing except setting `open` to false, and disables the close controls. |
| `open`              | `boolean`                                              | none     | Controls the open state.                                                                     |
| `defaultOpen`       | `boolean`                                              | `false`  | The open state on mount, when uncontrolled.                                                  |
| `onOpenChange`      | `(open, eventDetails) => void`                         | none     | Called when the drawer opens or closes.                                                      |
| `RootProps`         | `DrawerRootProps`                                      | none     | Reaches the root. Use it for Base UI root props that are not listed above.                   |
| `TriggerProps`      | `Omit<DrawerTriggerProps, "children">`                 | none     | Reaches the trigger. Its content is `trigger`.                                               |
| `PortalProps`       | `DrawerPortalProps`                                    | none     | Reaches the portal.                                                                          |
| `BackdropProps`     | `DrawerBackdropProps`                                  | none     | Reaches the backdrop.                                                                        |
| `ViewportProps`     | `DrawerViewportProps`                                  | none     | Reaches the viewport.                                                                        |
| `PopupProps`        | `DrawerPopupProps` without the keys Drawer sets itself | none     | Reaches the popup, for `aria-label`, `finalFocus`, `className` and the like.                 |
| `ContentProps`      | `Omit<DrawerContentProps, "children">`                 | none     | Reaches the content wrapper. Its content is Drawer's children.                               |

Drawer wraps Base UI's [Drawer](https://base-ui.com/react/components/drawer) and takes the props above unchanged. Every other Base UI prop goes to its part through the slot props.

### DrawerClose

`DrawerClose` takes every [`Button`](../../../buttons/src/button/README.md) prop except `render`, and is `variant="subtle"` unless you pass another. It is a `Button` already, so pass `size`, `variant` or `color` to it directly. It runs its own `onClick` before closing.

### DrawerPopup

`DrawerPopup` takes `title`, `description`, `action`, `footer` and `hideCloseButton`, as the matching `Drawer` props do. Every other prop goes to Base UI's Drawer Popup.

## Composition

The exported parts are each a Base UI part under its own name:

| Part              | What it is                                                                                                 |
| ----------------- | ---------------------------------------------------------------------------------------------------------- |
| `DrawerRoot`      | Holds the open state and the swipe settings. Renders no element.                                           |
| `DrawerTrigger`   | The control that opens the drawer. It treats its children as `trigger` is.                                 |
| `DrawerSwipeArea` | An invisible area that opens the drawer on a swipe from the edge it enters from. Opt-in.                   |
| `DrawerPortal`    | Moves the drawer out of the page flow.                                                                     |
| `DrawerBackdrop`  | The dimmed layer behind the panel.                                                                         |
| `DrawerViewport`  | A fixed full-screen layer the popup is inset against. This frees the popup's own `transform` for the drag. |
| `DrawerPopup`     | The surface, rendered as a `Card`.                                                                         |
| `DrawerContent`   | Wraps the body so a mouse user can select text inside without the drag becoming a swipe.                   |
| `DrawerClose`     | A subtle `Button` that closes the drawer.                                                                  |

`DrawerViewport` and `DrawerContent` are the two layers Drawer adds to the usual root, trigger, portal and backdrop. The gesture system needs both.

Render `DrawerSwipeArea` inside `DrawerRoot`, outside the portal, and place and size it yourself, such as a narrow strip fixed to the edge.

`pending` lives only on `Drawer`, so a composed drawer has no pending guard.

## Styling

- There is no `side` prop and no variant class. Edge placement is styled from the `data-swipe-direction` attribute Base UI puts on the popup.
- A left or right panel is `--drawer-size` wide (28rem), capped at the viewport less its inset.
- Every panel sits `--drawer-inset` from the screen edges. It is `calc(var(--spacing-unit) * 4)`, set in the component's CSS module.
- A left or right panel is as tall as the screen less its inset. An up or down panel caps there.
- The drag reads Base UI's `--drawer-swipe-movement-x`, `--drawer-swipe-movement-y`, `--drawer-snap-point-offset`, `--drawer-swipe-progress` and `--drawer-swipe-strength`.

## Accessibility

- **A `title` names the drawer.** Without one the drawer has no accessible name, so give it one through `PopupProps={{ "aria-label": "…" }}`.
- **An overflowing body is a tab stop,** so the keyboard can scroll it. It is also a region named by the title, so a screen reader announces where focus landed. An untitled drawer's body stays a plain tab stop, since a region needs a name. A focused body keeps its tab stop until focus leaves, even if it stops overflowing.
- **A string or function trigger is a button.** It renders as a focusable `<span role="button">`. A `<button>` or `Button` element keeps its native button semantics, and any other tag (`<span>`, `<div>`) gets `role="button"` and keyboard handling from Base UI.
- **A component trigger that isn't a button needs `nativeButton={false}`.** Without it Base UI warns, and the trigger is neither announced as a button nor opened by Enter and Space.
- **Focus returns to what was focused before the drawer opened.** Base UI does this on its own, but Safari doesn't focus a clicked button. When the drawer has no `trigger`, point `PopupProps.finalFocus` at the opener to make the return explicit.

## Gotchas

### Close button

- Don't build your own close button, and don't put one in `action`. The header already has one.
- `hideCloseButton` only removes the button. Escape, a backdrop click and a swipe still close the drawer.

### Triggers

- `DrawerTrigger` treats its children the same way `Drawer` treats `trigger`.
- A function trigger receives Base UI's trigger state (`open`, `disabled`), the same object its `render` function gets. Its result is content: Drawer renders it inside its own focusable trigger, the way it wraps a string, and re-renders it as the state changes.

  ```tsx
  <Drawer trigger={({ open }) => <Text>{open ? "Hide" : "Show"} details</Text>}>
    …
  </Drawer>
  ```

- A function trigger is a button whatever it returns, because Drawer owns the element around it. Don't return a `Button` from one, which nests a button inside a button. For a `Button` whose label follows the state, control `open` instead.
- A component element can't be inspected before it renders, so it is taken to be a button. Pass `nativeButton={false}` for one that isn't, such as a static `Text`:

  ```tsx
  <Drawer trigger={<Text>Details</Text>} TriggerProps={{ nativeButton: false }}>
    …
  </Drawer>
  ```

- A `render` of your own, through `TriggerProps`, replaces the trigger element as it does in Base UI. The trigger renders inside it, and `nativeButton` is yours to set.
- A `render` through `TriggerProps` still counts as a trigger, with or without `trigger`.

### Controlled state

- When a top-level prop and `RootProps` set the same key, the top-level prop wins.
- `onOpenChange` is the one exception. `RootProps.onOpenChange` and the top-level `onOpenChange` both run, `RootProps` first, and cancelling the change in the first skips the second.
- `TriggerProps`, `PopupProps` and `ContentProps` take none of the keys Drawer sets itself. The trigger's content is `trigger`, and `title`, `description`, `action`, `footer`, `hideCloseButton` and `children` (the content wrapper's content) are top-level props. Passing one through the slot is a type error, and at runtime the top-level value wins.

### Pending

- `pending` doesn't touch the submit button. `loading` only shows the spinner, so give the submit `disabled` as well, or it can be clicked twice:

  ```tsx
  <Drawer
    open={open}
    onOpenChange={setOpen}
    pending={saving}
    title="Preferences"
    footer={
      <>
        <DrawerClose>Cancel</DrawerClose>
        <Button onClick={save} loading={saving} disabled={saving}>
          Save
        </Button>
      </>
    }
  >
    …
  </Drawer>
  ```

- Don't build this guard yourself in `onOpenChange`, and don't pass `disabled` to `DrawerClose` for it. `pending` covers every way of closing, the header close button and swipe included, and works whether or not `open` is controlled.

### Scrolling

- The body reaches the panel's side edges and pads itself back in with Card's `--card-padding-inline-start` and `--card-padding-inline-end`, so its scrollbar sits at the surface edge. It leaves a focus ring's reach above and below its content. Dialog's body scrolls the same way, from the same shared rules.
- Unlike Dialog and Popover, a drawer keeps its header and footer pinned even on a screen shorter than 30rem, so a drag on the header can still expand a snap-point sheet.
- With `snapPoints` and an overflowing body, an upward drag on the body scrolls it and does not expand the sheet, following Base UI's scroll-edge rule. Drag the header to expand the sheet.
- Content added to the body later, such as options that load after the drawer opens, is measured too.
- The body is the scroll container, so `position: sticky` inside it sticks to the body, and a scroll listener belongs on the body, not the viewport.

### Base UI version

- Drawer is built on Base UI's `Drawer`, stable since 1.3, when it left the `DrawerPreview` namespace.
- `@base-ui/react` is a peer dependency, and any 1.9 or later 1.x release satisfies it. Drawer runs on your app's own install.
