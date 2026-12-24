# Dialog

> A centered modal dialog. It interrupts the page for a decision or a focused task: focus is trapped inside it and everything behind it is inert.

```tsx
import { Button, Dialog } from "@uiid/design-system";

<Dialog trigger={<Button>Archive</Button>} title="Archive this game?">
  You can restore it later from the archive.
</Dialog>;
```

`Dialog` is also exported from `@uiid/overlays`. For a panel anchored to an edge, use [`Drawer`](/overlays/drawer.md). For something attached to a control that doesn't block the page, use [`Popover`](/overlays/popover.md).

## Examples

### Basic

`trigger` opens the dialog, `title` and `description` fill the header, and the children fill the body. Leave `open` unset and the dialog runs itself from the trigger.

```tsx
export const Default = () => (
  <Dialog
    trigger={<Button>Open dialog</Button>}
    title="Dialog title"
    description="A short supporting description that sits beneath the title."
  >
    {BODY}
  </Dialog>
);
```

### Sizes

`size` is `small`, `medium` (the default), `large` or `xlarge`. Only the max width changes. The dialog stays centered.

```tsx
export const Sizes = () => (
  <Group gap={2}>
    {SIZES.map((size) => (
      <Dialog
        key={size}
        size={size}
        trigger={<Button>{size}</Button>}
        title={`Size: ${size}`}
        description="Only the max width changes; the dialog stays centered."
      >
        {BODY}
      </Dialog>
    ))}
  </Group>
);
```

### Full size

`size="full"` fills the viewport in both directions whatever the content, for viewers and inspectors. The footer stays at the bottom.

```tsx
export const Full = () => (
  <Dialog
    size="full"
    trigger={<Button>Open viewer</Button>}
    title="Contract.pdf"
    footer={
      <Group gap={2} ax="end" w="full">
        <DialogClose size="small">Close</DialogClose>
        <Button size="small">Download</Button>
      </Group>
    }
  >
    {BODY}
  </Dialog>
);
```

### Header

The header takes any combination of `title`, `description` and `action`. Every dialog also has a close button in its header, after any `action`: an icon-only ghost `Button` named "Close".

```tsx
export const HeaderVariants = () => (
  <Group gap={2}>
    <Dialog trigger={<Button>Title only</Button>} title="Title only">
      {BODY}
    </Dialog>
    <Dialog
      trigger={<Button>Full header</Button>}
      title="Full header"
      description="Title, description, and action."
      action={<Button size="xsmall">Action</Button>}
    >
      {BODY}
    </Dialog>
  </Group>
);
```

### Footer

`footer` renders a row of actions below the body. A button that only dismisses, such as Cancel, is `DialogClose`: a subtle `Button` that closes the dialog itself, so the dialog can stay uncontrolled. A button that does work before closing, like a submit that can fail, controls `open` with `open` and `onOpenChange` instead.

```tsx
export const Footer = () => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
      trigger={<Button>Notification preferences</Button>}
      title="Notification preferences"
      description="Choose how and when you'd like to be notified."
      footer={
        <Group gap={2} ax="end" w="full">
          <DialogClose size="small">Cancel</DialogClose>
          <Button size="small" onClick={() => setOpen(false)}>
            Save
          </Button>
        </Group>
      }
    >
      {BODY}
    </Dialog>
  );
};
```

### While work is pending

Set `pending` while a request started from the dialog is in flight. Escape, a backdrop click, the header close button and every `DialogClose` then can't close the dialog, and the close controls render disabled. Setting `open` to false still closes it, so a submit can close on success without clearing `pending` first.

```tsx
export const Pending = () => {
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setOpen(false);
    setSaving(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
      pending={saving}
      trigger={<Button>Rename game</Button>}
      title="Rename game"
      description="Saving takes a couple of seconds."
      footer={
        <Group gap={2} ax="end" w="full">
          <DialogClose size="small">Cancel</DialogClose>
          <Button
            size="small"
            onClick={save}
            loading={saving}
            disabled={saving}
          >
            Save
          </Button>
        </Group>
      }
    >
      {BODY}
    </Dialog>
  );
};
```

### Without a close button

`hideCloseButton` leaves the header close button out. Use it only when the user must act before leaving, such as a secret shown once, and give the footer the button that closes it. Escape and a backdrop click still close the dialog.

```tsx
export const RevealOnce = () => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
      hideCloseButton
      trigger={<Button>Create API key</Button>}
      title="Save your new API key"
      description="You won't be able to see it again."
      footer={
        <Group gap={2} ax="end" w="full">
          <Button size="small" onClick={() => setOpen(false)}>
            I've saved my key!
          </Button>
        </Group>
      }
    >
      <Text family="mono">sk_live_51H8xQ2eZvKYlo2C</Text>
    </Dialog>
  );
};
```

### Long content

Content taller than the screen scrolls inside the body. The header, with its close button, and the footer's actions stay in view.

```tsx
export const LongContent = () => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
      trigger={<Button>Terms of service</Button>}
      title="Terms of service"
      footer={
        <Group gap={2} ax="end" w="full">
          <Button size="small" onClick={() => setOpen(false)}>
            Accept
          </Button>
        </Group>
      }
    >
      <Stack gap={4}>
        <Group>
          <Button size="small" variant="subtle">
            Read the summary
          </Button>
        </Group>
        {Array.from({ length: 16 }, (_, index) => (
          <Text key={index}>{BODY}</Text>
        ))}
        <Group>
          <Button size="small" variant="subtle">
            Download a copy
          </Button>
        </Group>
      </Stack>
    </Dialog>
  );
};
```

### Triggers

An element passed as `trigger` becomes the trigger itself. A string renders as a focusable `<span role="button">`. A function receives the trigger's state (`open`, `disabled`) and its result is wrapped the same way as a string, so the label can follow the open state. A component that doesn't render a `<button>`, such as a static `Text`, needs `TriggerProps={{ nativeButton: false }}`.

```tsx
export const Triggers = () => (
  <Stack gap={2} ax="start">
    <Dialog trigger={<Button>Element trigger</Button>} title="Element trigger">
      {BODY}
    </Dialog>
    <Dialog trigger="String trigger" title="String trigger">
      {BODY}
    </Dialog>
    <Dialog
      trigger={({ open }) => (
        <Text weight="bold">{open ? "Viewing" : "Open"} function trigger</Text>
      )}
      title="Function trigger"
    >
      {BODY}
    </Dialog>
    <Dialog
      trigger={<Text weight="bold">Text trigger</Text>}
      TriggerProps={{ nativeButton: false }}
      title="Text trigger"
    >
      {BODY}
    </Dialog>
  </Stack>
);
```

### Opening from elsewhere

Leave `trigger` out and no trigger is rendered at all: no placeholder and no empty tab stop. Use this for one dialog shared by many openers, such as a list of rows that each open the same detail view. Control `open`, set it from whichever control was pressed, and point `PopupProps.finalFocus` at that control so focus returns to it.

```tsx
export const OpenedFromElsewhere = () => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(ITEMS[0]);
  const returnTo = useRef<HTMLElement | null>(null);

  return (
    <Stack gap={2} ax="start">
      {ITEMS.map((item) => (
        <Group key={item} gap={2} ay="center">
          <Text>{item}</Text>
          <Button
            size="small"
            variant="subtle"
            onClick={(event) => {
              returnTo.current = event.currentTarget;
              setSelected(item);
              setOpen(true);
            }}
          >
            View
          </Button>
        </Group>
      ))}
      <Dialog
        open={open}
        onOpenChange={setOpen}
        PopupProps={{ finalFocus: returnTo }}
        title={selected}
        description="One dialog shared by every row. Close it and focus returns to the button that opened it."
      >
        {BODY}
      </Dialog>
    </Stack>
  );
};
```

### Nested dialogs

A dialog opened from inside another leaves its backdrop out, as Base UI does by default, so the outer dialog stays undimmed behind it. Pass `BackdropProps={{ forceRender: true }}` and the inner dialog draws its backdrop over the outer dialog, dimming it.

```tsx
export const Nested = () => (
  <Dialog trigger={<Button>Settings</Button>} title="Settings">
    <Stack gap={4} ax="start">
      <Text>{BODY}</Text>
      <Dialog
        trigger={<Button color="red">Reset</Button>}
        size="small"
        title="Reset all settings?"
        BackdropProps={{ forceRender: true }}
        footer={<DialogClose>Cancel</DialogClose>}
      >
        This can't be undone.
      </Dialog>
    </Stack>
  </Dialog>
);
```

### Your own surface

`DialogPopup unstyled` renders the popup without its `Card`, for content that brings its own surface, such as a fullscreen viewer with its own frame and header. It is a prop of the `DialogPopup` part, so you compose the dialog from its parts. See [Composition](#composition).

```tsx
export const Unstyled = () => (
  <DialogRoot>
    <DialogTrigger>
      <Button>Open viewer</Button>
    </DialogTrigger>
    <DialogPortal>
      <DialogBackdrop />
      <DialogViewport>
        <DialogPopup unstyled size="full" aria-label="Contract.pdf">
          <Card
            h="full"
            shadow
            title="Contract.pdf"
            action={<DialogClose size="small">Close</DialogClose>}
          >
            {BODY}
          </Card>
        </DialogPopup>
      </DialogViewport>
    </DialogPortal>
  </DialogRoot>
);
```

## Props

| Prop              | Type                                                   | Default    | Description                                                                                  |
| ----------------- | ------------------------------------------------------ | ---------- | -------------------------------------------------------------------------------------------- |
| `trigger`         | `ReactNode \| ((state) => ReactNode)`                  | none       | What opens the dialog. An element is used as it is. A string or a function is wrapped.       |
| `title`           | `ReactNode`                                            | none       | The heading. It names the dialog.                                                            |
| `description`     | `ReactNode`                                            | none       | Supporting text under the title.                                                             |
| `action`          | `ReactNode`                                            | none       | Header content before the close button.                                                      |
| `footer`          | `ReactNode`                                            | none       | A row below the body, for actions.                                                           |
| `children`        | `ReactNode`                                            | none       | The body.                                                                                    |
| `size`            | `"small" \| "medium" \| "large" \| "xlarge" \| "full"` | `"medium"` | The max width. `full` fills the viewport.                                                    |
| `hideCloseButton` | `boolean`                                              | `false`    | Leaves out the header close button.                                                          |
| `pending`         | `boolean`                                              | `false`    | Blocks every way of closing except setting `open` to false, and disables the close controls. |
| `open`            | `boolean`                                              | none       | Controls the open state.                                                                     |
| `defaultOpen`     | `boolean`                                              | `false`    | The open state on mount, when uncontrolled.                                                  |
| `onOpenChange`    | `(open, eventDetails) => void`                         | none       | Called when the dialog opens or closes.                                                      |
| `modal`           | `boolean \| "trap-focus"`                              | `true`     | Base UI's `modal`: whether focus is trapped and the page behind is inert.                    |
| `RootProps`       | `DialogRootProps`                                      | none       | Reaches the root. Use it for Base UI root props that are not listed above.                   |
| `TriggerProps`    | `Omit<DialogTriggerProps, "children">`                 | none       | Reaches the trigger. Its content is `trigger`.                                               |
| `PortalProps`     | `DialogPortalProps`                                    | none       | Reaches the portal.                                                                          |
| `BackdropProps`   | `DialogBackdropProps`                                  | none       | Reaches the backdrop.                                                                        |
| `ViewportProps`   | `DialogViewportProps`                                  | none       | Reaches the viewport.                                                                        |
| `PopupProps`      | `DialogPopupProps` without the keys Dialog sets itself | none       | Reaches the popup, for `aria-label`, `initialFocus`, `finalFocus`, `className` and the like. |

Dialog wraps Base UI's [Dialog](https://base-ui.com/react/components/dialog). Its top-level root props are `open`, `defaultOpen`, `onOpenChange` and `modal`, the same set as Popover and Drawer. Every other Base UI prop goes to its part through the slot props (`RootProps`, `TriggerProps`, `PortalProps`, `BackdropProps`, `ViewportProps`, `PopupProps`).

### DialogClose

`DialogClose` takes every [`Button`](/buttons/button.md) prop except `render`, and is `variant="subtle"` unless you pass another. It runs its own `onClick` before closing.

### DialogPopup

| Prop                                       | Type                                                   | Default    | Description                                                                    |
| ------------------------------------------ | ------------------------------------------------------ | ---------- | ------------------------------------------------------------------------------ |
| `size`                                     | `"small" \| "medium" \| "large" \| "xlarge" \| "full"` | `"medium"` | The max width. `full` fills the viewport.                                      |
| `title`, `description`, `action`, `footer` | `ReactNode`                                            | none       | The same slots as on `Dialog`. A type error with `unstyled`.                   |
| `hideCloseButton`                          | `boolean`                                              | `false`    | Leaves out the header close button. A type error with `unstyled`.              |
| `unstyled`                                 | `boolean`                                              | `false`    | Renders the popup without its `Card`, with the children as its direct content. |

Every other prop goes to Base UI's Dialog Popup.

## Composition

When a slot prop isn't enough, build the dialog from its exported parts. Each is a Base UI part under its own name. Nest them in this order, as `Dialog` does:

| Part             | What it is                                                                 |
| ---------------- | -------------------------------------------------------------------------- |
| `DialogRoot`     | Holds the open state. Renders no element.                                  |
| `DialogTrigger`  | The control that opens the dialog. It treats its children as `trigger` is. |
| `DialogPortal`   | Moves the dialog out of the page flow.                                     |
| `DialogBackdrop` | The dimmed layer behind the popup.                                         |
| `DialogViewport` | The layer that centers the popup.                                          |
| `DialogPopup`    | The surface, rendered as a `Card`.                                         |
| `DialogClose`    | A subtle `Button` that closes the dialog.                                  |

`pending` is a `Dialog` prop, not a part's, so a composed dialog has none. `DialogClose` and the header close button stay enabled, and guarding the close is up to your own `onOpenChange` on `DialogRoot`.

### Unstyled popup

With `unstyled`, the children are the popup's direct content. There is no padding, background, border, radius or shadow, no header, close button or footer, and no scrolling body, so the popup is not a scroll container either. What makes it a dialog popup stays: the `size` variant, the open and close transition, the max height that keeps it inside the viewport, and the stacking above a dialog it opens from. It keeps the `dialog-popup` slot, and `className`, `ref`, `data-*`, `aria-*` and Base UI's popup props such as `initialFocus` reach the popup element.

```tsx
<DialogRoot>
  <DialogTrigger>
    <Button>Open viewer</Button>
  </DialogTrigger>
  <DialogPortal>
    <DialogBackdrop />
    <DialogViewport>
      <DialogPopup unstyled size="full" aria-label="Contract.pdf">
        <Card
          h="full"
          title="Contract.pdf"
          action={<DialogClose>Close</DialogClose>}
        >
          …
        </Card>
      </DialogPopup>
    </DialogViewport>
  </DialogPortal>
</DialogRoot>
```

- With no title, nothing names the dialog. Name it yourself with `aria-label`, or with `aria-labelledby` pointing at a heading in your content.
- Scrolling is yours too. Make your content's own scroll area the element that scrolls, since the popup won't.
- At `size="full"` the popup fills the viewport inside its 1.5rem padding on every side.
- `unstyled` belongs to the `DialogPopup` part only. `Dialog` doesn't take it, at the top level or through `PopupProps`.

## Accessibility

- **A `title` names the dialog.** It renders as an `<h2>` that labels the popup. A composed title, such as an icon beside the text, stays that heading, laid out as a row. Without a `title` the dialog has no accessible name, so give it one through `PopupProps={{ "aria-label": "…" }}`.
- **An overflowing body is a tab stop,** so the keyboard can scroll it. It is also a region named by the title, so a screen reader announces where focus landed. An untitled dialog's body stays a plain tab stop, since a region needs a name. A focused body keeps its tab stop until focus leaves, even if it stops overflowing.
- **A string or function trigger is a button.** It renders as a focusable `<span role="button">`. A `<button>` or `Button` element keeps its native button semantics, and any other tag (`<span>`, `<div>`) gets `role="button"` and keyboard handling from Base UI.
- **A component trigger that isn't a button needs `nativeButton={false}`.** Without it Base UI warns, and the trigger is neither announced as a button nor opened by Enter and Space.
- **Focus returns to what was focused before the dialog opened.** Base UI does this on its own, but Safari doesn't focus a clicked button. When the dialog has no `trigger`, point `PopupProps.finalFocus` at the opener to make the return explicit.

## Gotchas

### Close button

- Don't build your own close button, and don't put one in `action`. The header already has one.
- `hideCloseButton` only removes the button. Escape and a backdrop click still close the dialog.

### Trigger elements

- `DialogTrigger` treats its children the same way `Dialog` treats `trigger`.
- A function trigger is a button whatever it returns, because Dialog owns the element around it. Don't return a `Button` from one, which nests a button inside a button. For a `Button` whose label follows the state, control `open` instead.

  ```tsx
  <Dialog
    trigger={({ open }) => <Text>{open ? "Hide" : "Show"} preferences</Text>}
  >
    …
  </Dialog>
  ```

- The function receives Base UI's trigger state, the same object its `render` function gets, and re-renders as the state changes.
- A component element can't be inspected before it renders, so it is taken to be a button. Pass `nativeButton={false}` for one that isn't:

  ```tsx
  <Dialog
    trigger={<Text>Preferences</Text>}
    TriggerProps={{ nativeButton: false }}
  >
    …
  </Dialog>
  ```

- A `render` of your own, through `TriggerProps`, replaces the trigger element as it does in Base UI. The trigger renders inside it, and `nativeButton` is yours to set.
- A `render` through `TriggerProps` still counts as a trigger, with or without `trigger`.

### Controlled state

- A component that wraps a controlled dialog should derive `open` and `onOpenChange` from `DialogProps` and not redefine them. Use `Required`, because Dialog marks them optional:

  ```tsx
  import type { DialogProps } from "@uiid/design-system";

  type ConfirmDialogProps = Required<Pick<DialogProps, "open" | "onOpenChange">> & { … };
  ```

- When a top-level prop and `RootProps` set the same key, the top-level prop wins. `<Dialog modal={false} RootProps={{ modal: true }} />` is non-modal.
- `onOpenChange` is the one exception. `RootProps.onOpenChange` and the top-level `onOpenChange` both run, `RootProps` first, and cancelling the change in the first skips the second.
- `TriggerProps` and `PopupProps` take none of the keys Dialog sets itself. The trigger's content is `trigger`, and `size`, `title`, `description`, `action`, `footer`, `hideCloseButton` and `children` are top-level props. Passing one through the slot is a type error, and at runtime the top-level value wins.

### Pending

- `pending` doesn't touch the submit button. `loading` only shows the spinner, so give the submit `disabled` as well, or it can be clicked twice:

  ```tsx
  <Dialog
    open={open}
    onOpenChange={setOpen}
    pending={saving}
    title="Rename game"
    footer={
      <>
        <DialogClose>Cancel</DialogClose>
        <Button onClick={save} loading={saving} disabled={saving}>
          Save
        </Button>
      </>
    }
  >
    …
  </Dialog>
  ```

- Clear the flag when the request fails, in `catch` or `finally`. A flag left on after a throw leaves the user unable to close the dialog.
- Don't build this guard yourself in `onOpenChange`, and don't pass `disabled` to `DialogClose` for it. `pending` covers every way of closing, the header close button included, and works whether or not `open` is controlled.

### Nesting

- With `forceRender`, only the inner backdrop is raised. A dialog that isn't nested layers as before.
- This covers a Dialog inside a Dialog. A Dialog opened from a Drawer or another overlay isn't lifted.

### Scrolling

- The body reaches the popup's side edges and pads itself back in with Card's `--card-padding-inline-start` and `--card-padding-inline-end`, so its scrollbar sits at the surface edge and not inside the padding.
- The body leaves a focus ring's reach above and below its content, so don't pad the content to stop a ring being cut off. If one still is, the control is inside its own scrolling wrapper, and that wrapper needs the room.
- Content added to the body later, such as options that load after the dialog opens, is measured too.
- The body is the scroll container, so `position: sticky` inside it sticks to the body, and a scroll listener belongs on the body, not the viewport.
- On a screen shorter than 30rem, where a pinned header and footer would leave the body almost no room, the whole popup scrolls in the viewport instead.
- The popup renders as a [`Card`](/cards/card.md), so its content slots match Drawer and Popover.
