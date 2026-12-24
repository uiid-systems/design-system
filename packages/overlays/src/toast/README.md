# Toaster

> The viewport for short notifications that close themselves. There is no trigger: you add a toast from code, anywhere in the app.

```tsx
import {
  Button,
  ToastProvider,
  Toaster,
  useToastManager,
} from "@uiid/design-system";

const SaveButton = () => {
  const toastManager = useToastManager();
  return (
    <Button onClick={() => toastManager.add({ description: "Changes saved." })}>
      Save
    </Button>
  );
};

<ToastProvider>
  <SaveButton />
  <Toaster />
</ToastProvider>;
```

These are also exported from `@uiid/overlays`. Use a toast to confirm something after the fact (saved, copied, deleted) without interrupting the user, or to report on work that takes a while. A toast is not a dialog. It holds nothing the user must act on. If a message needs a decision, use [`Dialog`](../dialog/README.md).

## Setup

Unlike the other overlays, Toaster is not one component. It is a provider, a viewport and a hook, and all three have to be present:

| Piece             | What it does                                                                    |
| ----------------- | ------------------------------------------------------------------------------- |
| `ToastProvider`   | Wraps the app once and holds the queue.                                         |
| `Toaster`         | Rendered once inside the provider. It is the viewport the toasts appear in.     |
| `useToastManager` | Called anywhere below the provider. It returns the methods and the active list. |

`useToastManager` returns:

| Member      | What it does                               |
| ----------- | ------------------------------------------ |
| `add()`     | Pushes a toast and returns its id.         |
| `update()`  | Changes a toast in place.                  |
| `close()`   | Dismisses a toast.                         |
| `promise()` | Follows a promise from loading to settled. |
| `toasts`    | The active list.                           |

### Outside React

To fire toasts from code that can't call a hook, such as an API client or a module-level helper, make a manager with `createToastManager` and hand it to the provider. It has `add()`, `update()`, `close()` and `promise()`. `toasts` is still read through `useToastManager`.

```tsx
export const toastManager = createToastManager();

<ToastProvider toastManager={toastManager}>
  <App />
  <Toaster />
</ToastProvider>;
```

A manager does nothing until a `ToastProvider` subscribes to it, so a toast added before the provider mounts is dropped.

## Examples

### Basic

`add()` pushes a toast. A `description` on its own is enough.

<!-- example: Default -->

### Title and description

`title` renders above `description`. Either can stand alone. They label and describe the toast for assistive tech.

<!-- example: TitleAndDescription -->

### Types

`type` is any string, and lands on the toast as `data-type`. `success`, `error`, `warning` and `info` show an icon on the title's first line and color the surface green, red, yellow and blue. Any other string shows no icon on a neutral surface.

<!-- example: Types -->

### Loading

A `loading` toast shows a spinner on a neutral surface and no close button. It never times out, so it stays until you `update()` it when the work settles. `promise()` does all of this for you, setting `loading`, then `success` or `error`.

<!-- example: Loading -->

### Color

`data.color` takes a palette hue for the surface. It overrides the hue a type gives, or colors a toast whose type has none.

<!-- example: Color -->

### Action

`actionProps` renders a button in the toast. Its `children` is the label.

<!-- example: Action -->

### Extra content

`data.children` renders below the text, for content like a [`Progress`](../../../indicators/src/progress/README.md) bar. Pass a new node through `update()` to change it. Here the bar counts sources and the toast turns into a success once they are all done.

<!-- example: WithProgress -->

### Position

`position` on `Toaster` anchors the stack to the `top` or the `bottom` of the screen. The default is `bottom`.

<!-- example: Positions -->

### Stacking

Each `add()` stacks another toast into the viewport. A collapsed stack takes the frontmost toast's height, and the body of a taller toast behind it fades out.

<!-- example: Stacking -->

## Props

| Prop            | Type                                   | Default    | Description                                                                       |
| --------------- | -------------------------------------- | ---------- | --------------------------------------------------------------------------------- |
| `position`      | `"top" \| "bottom"`                    | `"bottom"` | The edge of the screen the stack is anchored to.                                  |
| `PortalProps`   | `ToastPortalProps`                     | none       | Reaches the portal. Pass `container` to render the stack outside `document.body`. |
| `ViewportProps` | `Omit<ToastViewportProps, "position">` | none       | Reaches the viewport.                                                             |

`Toaster` takes no other props.

### ToastProvider

`ToastProvider` takes the props of Base UI's Toast Provider:

| Prop           | Type                             | Default | Description                                            |
| -------------- | -------------------------------- | ------- | ------------------------------------------------------ |
| `timeout`      | `number`                         | `5000`  | Milliseconds until a toast closes itself.              |
| `limit`        | `number`                         | `3`     | How many toasts are visible at once.                   |
| `toastManager` | a `createToastManager()` manager | none    | A manager made outside React, for the provider to use. |

### Toast options

Base UI's [Toast](https://base-ui.com/react/components/toast) is the underlying primitive, and its options pass through `add()` and `update()` unchanged. Toaster renders these fields:

| Option          | Type         | Default                            | Description                                                                                     |
| --------------- | ------------ | ---------------------------------- | ----------------------------------------------------------------------------------------------- |
| `title`         | `ReactNode`  | none                               | The first line. It labels the toast.                                                            |
| `description`   | `ReactNode`  | none                               | The text under the title. It describes the toast.                                               |
| `type`          | `string`     | none                               | `success`, `error`, `warning`, `info` and `loading` get an icon. The first four also get a hue. |
| `actionProps`   | button props | none                               | Props for an action button. `children` is its label.                                            |
| `timeout`       | `number`     | the provider's `timeout`           | Milliseconds until the toast closes itself. `0` keeps it open.                                  |
| `data.children` | `ReactNode`  | none                               | Content rendered below the title and description.                                               |
| `data.color`    | `CardColor`  | the type's hue, or neutral         | A palette hue for the surface.                                                                  |
| `data.closable` | `boolean`    | `true`, except on `loading` toasts | Shows the close button.                                                                         |

The three `data` fields are Toaster's own. They live on `data` because Base UI has no field for them.

```tsx
const toastManager = useToastManager();

const id = toastManager.add({
  title: "Syncing",
  type: "loading",
  data: { children: <Progress value={null} /> },
});

toastManager.update(id, {
  title: "Sync complete",
  type: "success",
  data: {},
});
```

## Composition

`Toaster` is built from exported parts, each a Base UI part under its own name. Compose them when the default layout doesn't fit.

| Part               | What it is                                                                                       |
| ------------------ | ------------------------------------------------------------------------------------------------ |
| `ToastProvider`    | Holds the queue.                                                                                 |
| `ToastPortal`      | Moves the stack out of the page flow.                                                            |
| `ToastViewport`    | The stack. Takes `position` (`"top"` or `"bottom"`, default `"bottom"`).                         |
| `ToastRoot`        | Places and animates one toast, and renders a `Card` inside itself as the surface. Takes `color`. |
| `ToastContent`     | Wraps the toast's body.                                                                          |
| `ToastTitle`       | The toast's `title`.                                                                             |
| `ToastDescription` | The toast's `description`.                                                                       |
| `ToastAction`      | The button from the toast's `actionProps`. Renders nothing when there are none.                  |
| `ToastClose`       | The close button, named "Close".                                                                 |

- Keep the body inside `ToastContent`. Collapsed toasts take the frontmost toast's height, and `ToastContent` fades out the body of any toast stacked behind it.
- `ToastRoot`'s `color` goes to the Card inside it. `ToastRoot` doesn't read `type`, so a custom layout picks its own hue and icon.
- A `className` on `ToastRoot` reaches the positioned element, not the surface.
- `Toaster` points each toast's `swipeDirection` at the edge its stack is anchored to: `up` and `right` at the top, `down` and `right` at the bottom. A custom layout passes its own, or gets Base UI's `down` and `right`.

## Accessibility

- **The title has to say what happened on its own.** The type's icon is hidden from assistive tech and the hue is visual only. Write "Couldn't save", not a bare "Save".
- **The close button is hidden from assistive tech until the stack is expanded or focused,** as in Base UI, so a collapsed stack doesn't announce one close button per toast.

## Gotchas

- **`update()` replaces `data` whole.** It merges a toast's top-level fields, not the keys inside `data`, so `update(id, { data: { children } })` drops the toast's `color` and `closable`. Pass every `data` field the toast should keep. `data: {}` clears them all.
- **`update()` does nothing once a toast is closing or closed.** The result of slow work is lost if the user swiped its toast away first. When the outcome must be seen, check `toasts` for the id and `add()` a new toast instead.
- **Leave `timeout` off a `loading` toast.** A `loading` toast never times out, and its timer starts once `update()` changes its type. A `timeout` carries over into the update, so a `0` there leaves the settled toast open for good.
- **Toasts sit above dialogs.** The viewport reads `--overlays-toast-z-index`, above the backdrop and popup level, so a toast fired from inside a `Dialog` shows over it.
- **A toast added before the provider mounts is dropped.** A `createToastManager()` manager does nothing until a `ToastProvider` subscribes to it.
