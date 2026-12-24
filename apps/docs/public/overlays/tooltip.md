# Tooltip

> Short descriptive text that appears when a control is hovered or focused. Use it to explain a control whose purpose isn't obvious from its own label, such as an icon-only button.

```tsx
import { Tooltip } from "@uiid/design-system";

<Tooltip trigger={<a href="/terms">Net 30</a>}>
  Payment is due in 30 days
</Tooltip>;
```

`Tooltip` is also exported from `@uiid/overlays`. On a [`Button`](/buttons/button.md), use Button's own `tooltip` prop instead: it opens on a disabled button's hover as well as its focus, and a string `tooltip` names an icon-only button and describes the rest. For a control, a link, or anything a user needs to read or act on, use [`Popover`](/overlays/popover.md).

## Examples

### Basic

`trigger` is what the tooltip describes, and the children are the text.

```tsx
export const Default = () => (
  <Tooltip trigger={<Button>Hover me</Button>}>Helpful information</Tooltip>
);
```

### Positioning

`PositionerProps` takes Base UI's `side`, `align`, `sideOffset` and `collisionPadding`. The tooltip flips and shifts on its own to stay on screen. `sideOffset` and `collisionPadding` keep their defaults when you set only `side` or `align`.

```tsx
export const Positioning = () => (
  <Group gap={2}>
    {SIDES.map((side) => (
      <Tooltip
        key={side}
        trigger={<Button>{side}</Button>}
        PositionerProps={{ side }}
      >
        Positioned {side}
      </Tooltip>
    ))}
  </Group>
);
```

### Delay

`delay` is the hover dwell time before the tooltip appears, in milliseconds. The default is 300, the same as Button's `tooltip`.

```tsx
export const Delay = () => (
  <Group gap={2}>
    <Tooltip trigger={<Button>Instant</Button>} delay={0}>
      Shows immediately
    </Tooltip>
    <Tooltip trigger={<Button>Default</Button>}>Uses the default delay</Tooltip>
    <Tooltip trigger={<Button>Slow</Button>} delay={800}>
      Waits 800ms
    </Tooltip>
  </Group>
);
```

### Triggers

An element passed as `trigger` is used as the trigger itself. Tooltips open on focus as well as hover, so keyboard users reach them too. An icon-only button still needs an accessible name of its own, because the tooltip doesn't give it one.

```tsx
export const Triggers = () => (
  <Stack gap={2} ax="start">
    <Tooltip trigger={<Button>Element trigger</Button>}>
      Attached to the button
    </Tooltip>
    <Tooltip
      trigger={
        <Button shape="square" aria-label="Settings">
          <SettingsIcon />
        </Button>
      }
    >
      Icon buttons need an accessible name of their own
    </Tooltip>
  </Stack>
);
```

## Props

| Prop              | Type                                               | Default | Description                                                                                           |
| ----------------- | -------------------------------------------------- | ------- | ----------------------------------------------------------------------------------------------------- |
| `trigger`         | `ReactNode \| ((state) => ReactNode)`              | none    | What the tooltip describes. Required. An element is used as it is. A string or a function is wrapped. |
| `children`        | `ReactNode`                                        | none    | The tooltip's text.                                                                                   |
| `delay`           | `number`                                           | `300`   | Milliseconds of hover before the tooltip opens.                                                       |
| `open`            | `boolean`                                          | none    | Controls the open state.                                                                              |
| `defaultOpen`     | `boolean`                                          | `false` | The open state on mount, when uncontrolled.                                                           |
| `onOpenChange`    | `(open, eventDetails) => void`                     | none    | Called when the tooltip opens or closes.                                                              |
| `ProviderProps`   | `TooltipProviderProps`                             | none    | Reaches the provider. Used only when the Tooltip mounts its own, outside any `TooltipProvider`.       |
| `RootProps`       | `TooltipRootProps`                                 | none    | Reaches the root. Use it for Base UI root props such as `disabled`.                                   |
| `TriggerProps`    | `Omit<TooltipTriggerProps, "children" \| "delay">` | none    | Reaches the trigger. Its content is `trigger`.                                                        |
| `PortalProps`     | `TooltipPortalProps`                               | none    | Reaches the portal.                                                                                   |
| `PositionerProps` | `TooltipPositionerProps`                           | none    | Reaches the positioner: `side`, `align`, `sideOffset`, `collisionPadding`.                            |
| `PopupProps`      | `Omit<TooltipPopupProps, "children">`              | none    | Reaches the popup. Its content is Tooltip's children.                                                 |

Tooltip wraps Base UI's [Tooltip](https://base-ui.com/react/components/tooltip). Its top-level root props are `open`, `defaultOpen` and `onOpenChange`, the same root set as the other overlays. It has no `modal`, because Base UI's Tooltip root doesn't take one. Every other Base UI prop goes to its part through the slot props.

### TooltipProvider

| Prop    | Type     | Default | Description                                      |
| ------- | -------- | ------- | ------------------------------------------------ |
| `delay` | `number` | `300`   | The delay for every tooltip inside the provider. |

Every other prop goes to Base UI's Tooltip Provider.

### TooltipPositioner

| Prop               | Type          | Default | Description                                          |
| ------------------ | ------------- | ------- | ---------------------------------------------------- |
| `sideOffset`       | as in Base UI | `8`     | The gap between the trigger and the tooltip, in px.  |
| `collisionPadding` | as in Base UI | `16`    | The space kept between the tooltip and the viewport. |

Every other prop goes to Base UI's Tooltip Positioner.

## Composition

The parts are exported for layouts the single component can't express. Each takes its slot's props plus the keys that slot leaves out.

| Part                | What it is                                                                           |
| ------------------- | ------------------------------------------------------------------------------------ |
| `TooltipProvider`   | Groups the tooltips inside it and sets their delay.                                  |
| `TooltipRoot`       | Holds the open state. Renders no element.                                            |
| `TooltipTrigger`    | The element the tooltip describes. Also takes `children` and `delay`.                |
| `TooltipPortal`     | Moves the tooltip out of the page flow.                                              |
| `TooltipPositioner` | Places the popup. Carries the `sideOffset` (8) and `collisionPadding` (16) defaults. |
| `TooltipPopup`      | The inverted surface. Takes `children`, and renders them in a size `-1` `Text`.      |

### Grouping tooltips

A Tooltip outside any `TooltipProvider` mounts its own, with `ProviderProps`. Wrap a group of them in a single `TooltipProvider` so that once one is open, moving between neighbouring triggers skips the delay. Tooltips inside it share that provider, and their `ProviderProps` go unused. Button's own `tooltip` mounts its own provider, so Buttons don't group.

## Styling

- The popup inverts its surface: the foreground color is its background and the background color is its text. This is what separates it visually from `Popover`.
- It caps its width at `--tooltip-max-width` (15rem) and wraps long unbroken strings, such as URLs, so they don't overflow.
- Both come from the global `composes-tooltip` composition, which another floating surface can compose to share the treatment.

## Accessibility

- **Only for non-essential, non-interactive text.** A tooltip can't be opened by touch, and Base UI renders it for sighted users only: it isn't announced, and gives the trigger no name or description. Never put a control, a link, or information a user needs inside one. Use `Popover` for that.
- **Give the trigger an accessible name of its own.** The tooltip does not name it.
- **A string or function trigger is focusable.** It is wrapped in a focusable `role="button"` span.
- **An element trigger keeps its own semantics.** A `<button>`, a link or a `Button` is already focusable. A `<span>` or a `Text` gets no `tabIndex` from the trigger, so give it one or keyboard users never reach it: `<Tooltip trigger={<Text tabIndex={0}>Net 30</Text>}>`.

## Gotchas

- **A disabled `Button` as `trigger` opens on focus only.** Its disabled styling turns off pointer events, so hover never reaches it. Button's `tooltip` prop sits on a wrapper that still takes hover.
- **The content renders inside a size `-1` `Text` span,** so keep it to text and inline elements.
- **Composing from the parts? Put them inside a `TooltipProvider`.** The 300ms default lives on `TooltipProvider`. Without one, Base UI's own 600ms applies.
- **A top-level prop wins over the same key in `RootProps`.** `onOpenChange` is the one exception: `RootProps.onOpenChange` and the top-level `onOpenChange` both run, `RootProps` first, and cancelling the change in the first skips the second.
- **`TriggerProps` takes neither `children` nor `delay`, and `PopupProps` takes no `children`.** The trigger's content is `trigger`. Passing one of these through the slot is a type error, and at runtime the top-level value wins.
