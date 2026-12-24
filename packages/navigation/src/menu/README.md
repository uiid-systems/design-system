# Menu

> A list of actions that opens from a trigger. Pass the entries as an array, and an entry with entries of its own opens a submenu.

```tsx
import { Button, Menu } from "@uiid/design-system";

<Menu
  trigger={<Button>Actions</Button>}
  items={[
    { label: "Edit", value: "edit", onClick: onEdit },
    { label: "Delete", value: "delete", onClick: onDelete },
  ]}
/>;
```

`Menu` is also exported from `@uiid/navigation`. Use it to put a set of actions behind one control, such as a row's overflow button or a toolbar's extra commands. For a menu that opens at the pointer on right-click, use [`ContextMenu`](../context-menu/README.md).

Menu wraps Base UI's [Menu](https://base-ui.com/react/components/menu) and takes its props unchanged. It comes in two forms: `Menu`, which draws the whole tree from a `trigger` and an `items` array, and the parts it is built from, exported for composing by hand. Reach for `items` first. See [Composition](#composition) for what only the parts can do.

## Examples

### Basic

`trigger` is what opens the menu, and `items` are its entries. Each entry takes a `label` and a `value`, which is its key. A `Button` trigger keeps its native button semantics.

<!-- example: Default -->

### Icons and disabled entries

An entry's `icon` is drawn before its label. `disabled` locks the entry.

<!-- example: Icons -->

### Actions

Each entry's `onClick` runs when it is chosen, and the menu closes.

<!-- example: Actions -->

### Descriptions

An entry's `description` is a second line stacked under its label. It works on a submenu's trigger too.

<!-- example: ItemDescriptions -->

### Links

An entry with an `href` is a real link, so middle-click and open in a new tab work. It looks and highlights like any other row, and it closes the menu when clicked.

<!-- example: Links -->

### Separators

An entry `{ type: "separator" }` draws a line between sets of entries, in a submenu too. The arrow keys skip it.

<!-- example: Separators -->

### Submenus

An entry with its own `items` opens a submenu beside it. On such an entry, `disabled` applies to the submenu's trigger and `onClick` is ignored.

<!-- example: Submenu -->

### Nested submenus

An entry in a submenu can have `items` of its own, to any depth.

<!-- example: NestedSubmenus -->

### Disabled rows

A disabled row is dimmed and takes no pointer. The keyboard still lands on it, so focus never disappears, but choosing it does nothing.

<!-- example: Disabled -->

### Long labels

A long label widens the popup, and the submenu chevron stays at the far edge.

<!-- example: LongLabels -->

### Placement

`side` and `align` place the popup against its trigger.

<!-- example: Placement -->

### Icon-only trigger

An icon-only `Button` works as the trigger for a row's overflow menu. Name it with its `tooltip` or an `aria-label`.

<!-- example: IconTrigger -->

### Function trigger

Pass a function as `trigger` to follow the open state. It receives `open` and `disabled`. Menu renders its result inside its own focusable trigger, so don't return a `Button` from one. Keep the label stable: the trigger already announces its state through `aria-expanded`.

<!-- example: FunctionTrigger -->

### Controlled

`open` and `onOpenChange` through `RootProps` control the open state. This is also how a `Button` trigger gets a label that follows the state.

<!-- example: Controlled -->

### Without a backdrop

The page dims behind the open menu. `backdrop={false}` leaves it undimmed. The menu is still modal, so page scroll stays locked and outside pointers are blocked.

<!-- example: WithoutBackdrop -->

### Non-modal

`RootProps={{ modal: false }}` leaves the page scrollable and clickable while the menu is open. No backdrop is drawn, whatever `backdrop` is set to.

<!-- example: NonModal -->

### Composed from parts

Compose the parts for a menu the `items` array can't express. See [Composition](#composition).

<!-- example: Composed -->

### Composed rows with descriptions

A composed `MenuItem` takes `label`, `icon` and `description` as props.

<!-- example: Descriptions -->

### Groups

`MenuGroup` sets rows apart under a `MenuGroupLabel`, which names the group for assistive tech. Groups are composed only: in `items`, an entry with its own `items` is a submenu, not a group.

<!-- example: Groups -->

### Checkbox items

`MenuCheckboxItem` toggles a setting. The menu stays open after each toggle, so several can be set at once. A checked, disabled row keeps its check.

<!-- example: ViewToggles -->

### Radio items

`MenuRadioGroup` holds a one-of-many choice. Choosing a `MenuRadioItem` checks it and unchecks the rest. The menu stays open unless a row sets `closeOnClick`.

<!-- example: SortPicker -->

### Checkbox and radio items together

Checkbox and radio rows share one layout, so their labels and checks line up in the same menu. Here each set sits under its own `MenuGroupLabel`.

<!-- example: ViewOptions -->

## Props

| Prop       | Type                                  | Default   | Description                                                                              |
| ---------- | ------------------------------------- | --------- | ---------------------------------------------------------------------------------------- |
| `trigger`  | `ReactNode \| ((state) => ReactNode)` | required  | What opens the menu: a string, an element or a function of the trigger's state.          |
| `items`    | `MenuItemType[]`                      | required  | The entries. See [MenuItemType](#menuitemtype).                                          |
| `side`     | Base UI's `Side`, such as `"top"`     | Base UI's | Which side of the trigger the popup opens on.                                            |
| `align`    | `"start" \| "center" \| "end"`        | Base UI's | How the popup lines up with the trigger along that side.                                 |
| `backdrop` | `boolean`                             | `true`    | Dims the page behind the open menu. Visual only. Never drawn when the menu is non-modal. |

`Menu` takes no other props directly. Everything else goes to Base UI through the [slot props](#slot-props) below.

### MenuItemType

An entry is an action, a link or a separator.

| Prop          | Type              | Default  | Description                                                                  |
| ------------- | ----------------- | -------- | ---------------------------------------------------------------------------- |
| `label`       | `string`          | required | The row's text.                                                              |
| `value`       | `string`          | required | The entry's key. It must be unique among its siblings.                       |
| `icon`        | `Icon`            | none     | Drawn before the label.                                                      |
| `description` | `ReactNode`       | none     | A second line, stacked under the label.                                      |
| `onClick`     | `(event) => void` | none     | Base UI's `onClick` for the row. Ignored on an entry with `items`.           |
| `disabled`    | `boolean`         | none     | The row, or a submenu's trigger, ignores interaction. Not allowed on a link. |
| `items`       | `MenuItemType[]`  | none     | Makes the entry a submenu of these entries. Not allowed on a link.           |
| `href`        | `string`          | none     | Makes the entry a link, drawn through `MenuLinkItem`.                        |
| `type`        | `"separator"`     | none     | Makes the entry a separator. A separator takes no other field.               |

### Slot props

Each slot forwards props to one part, or to every part of a kind. Each slot except `RootProps` omits the keys Menu fills itself, so passing one there is a type error: `side` and `align` are top-level props, the content of the trigger and of every row comes from `trigger` and `items`, and Menu fills every portal, positioner and popup itself.

| Slot                     | Reaches                                                          | Takes no                                           |
| ------------------------ | ---------------------------------------------------------------- | -------------------------------------------------- |
| `RootProps`              | The root `MenuRoot`                                              |                                                    |
| `PortalProps`            | The root portal and every submenu's portal                       | `children`                                         |
| `TriggerProps`           | The trigger                                                      | `children`                                         |
| `BackdropProps`          | The backdrop                                                     |                                                    |
| `PositionerProps`        | The root positioner                                              | `side`, `align`, `children`                        |
| `PopupProps`             | The root popup                                                   | `children`                                         |
| `ItemProps`              | Every action row, at every depth                                 | `label`, `icon`, `description`, `children`         |
| `LinkItemProps`          | Every link row (each entry with an `href`), at every depth       | `href`, `label`, `icon`, `description`, `children` |
| `SeparatorProps`         | Every separator, at every depth                                  | `children`                                         |
| `SubmenuRootProps`       | Every submenu root, at every depth                               | `children`                                         |
| `SubmenuTriggerProps`    | Every submenu trigger, at every depth                            | `label`, `icon`, `description`, `children`         |
| `SubmenuPositionerProps` | Every submenu's positioner, at every depth, and never the root's | `children`                                         |
| `SubmenuPopupProps`      | Every submenu's popup, at every depth, and never the root's      | `children`                                         |

- The row and submenu slots reach every level at once, so one `ItemProps` styles every action row at any depth.
- `PortalProps={{ container }}` renders the whole menu inside that container.
- `PopupProps` and `SubmenuPopupProps` take the layout props the popup's `Card` accepts (`p`, `gap`, `w`) and a palette `color`. The popup defaults to `p={2}`, `gap={0}` and `w="full"`.

## Triggers

What `trigger` renders depends on what you pass. `MenuTrigger` treats its children the same way.

- **A string** renders as a focusable `<span role="button">`.
- **An element** becomes the trigger itself. A `<button>` or `Button` keeps its native button semantics and carries the menu's `aria-expanded`. Any other tag (`<span>`, `<div>`) gets `role="button"` and keyboard handling from Base UI.
- **A function** receives Base UI's trigger state (`open`, `disabled`), the same object its `className` and `render` functions get. Its result is content: Menu renders it inside its own focusable trigger, the way it wraps a string, and re-renders it as the state changes.

```tsx
<Menu
  trigger={({ open }) => <Text>{open ? "Hide" : "Show"} actions</Text>}
  items={items}
/>
```

A `render` of your own, through `TriggerProps`, replaces that element as it does in Base UI: the trigger renders inside it, and `nativeButton` is yours to set.

## Composition

Compose the parts when the menu needs something the array has no entry for:

- Groups under a label, with `MenuGroup` and `MenuGroupLabel`.
- Toggles and one-of-many choices, with `MenuCheckboxItem`, `MenuRadioGroup` and `MenuRadioItem`.
- State for one submenu. `SubmenuRootProps` reaches every submenu at once, so an `open` passed there controls all of them together.
- A row drawn from your own `children` in place of its `icon`, `label` and `description` block, or a link drawn by its own router component.

```tsx
<MenuRoot>
  <MenuTrigger>
    <Button>Actions</Button>
  </MenuTrigger>
  <MenuPortal>
    <MenuBackdrop />
    <MenuPositioner>
      <MenuPopup>
        <MenuItem label="Edit" icon={PencilIcon} />
        <MenuSeparator />
        <MenuItem label="Delete" icon={Trash2Icon} />
      </MenuPopup>
    </MenuPositioner>
  </MenuPortal>
</MenuRoot>
```

| Part                        | What it is for                                                                             |
| --------------------------- | ------------------------------------------------------------------------------------------ |
| `MenuRoot`                  | State and context for one menu.                                                            |
| `MenuTrigger`               | What opens the menu.                                                                       |
| `MenuPortal`                | Moves the popup out of the page flow. Each menu and submenu has its own.                   |
| `MenuBackdrop`              | The dimmed layer behind the popup.                                                         |
| `MenuPositioner`            | Places the popup. It sits 4px from the trigger and keeps 16px clear of the viewport edges. |
| `MenuPopup`                 | The surface that holds the rows. A `Card`.                                                 |
| `MenuItem`                  | An action row. Takes `label`, `icon` and `description`, or `children`.                     |
| `MenuLinkItem`              | A row that navigates. A real `<a>`.                                                        |
| `MenuSeparator`             | The same line a separator entry draws.                                                     |
| `MenuGroup`                 | Sets rows apart as a group.                                                                |
| `MenuGroupLabel`            | Names its group.                                                                           |
| `MenuCheckboxItem`          | A row that toggles.                                                                        |
| `MenuCheckboxItemIndicator` | The check of a checkbox row, for rows drawn from `children`.                               |
| `MenuRadioGroup`            | Holds a one-of-many choice.                                                                |
| `MenuRadioItem`             | One choice in a radio group.                                                               |
| `MenuRadioItemIndicator`    | The check of a radio row, for rows drawn from `children`.                                  |
| `SubmenuRoot`               | State and context for one submenu.                                                         |
| `SubmenuTrigger`            | The row that opens a submenu. Draws a chevron at its far edge.                             |

Each part that renders an element sets a `data-slot` of its own name in kebab case, such as `menu-popup` or `submenu-trigger`. The submenu's chevron is `submenu-chevron`.

### MenuLinkItem

`MenuLinkItem` takes Base UI's `render`, so a router's link component can draw the row:

```tsx
<MenuLinkItem render={<Link to="/settings" />} label="Settings" />
```

A composed `MenuLinkItem` keeps Base UI's default of `closeOnClick={false}`. Only a link entry in `items` closes the menu by default.

### SubmenuTrigger

`SubmenuTrigger` renders a `Group`, so it and `SubmenuTriggerProps` take Group's layout props (`gap`, `p`, `ax`, `ay` and so on) alongside Base UI's. It defaults to `gap={4}`, `ay="center"` and `ax="space-between"`, which holds the submenu's chevron at the far edge. Pass any of them to change it.

### MenuGroup and MenuGroupLabel

`MenuGroup` and `MenuGroupLabel` wrap Base UI's `Group` and `GroupLabel` and take their props unchanged. The label is painted like Select's group label.

### MenuCheckboxItem

`MenuCheckboxItem` wraps Base UI's `CheckboxItem` and takes its props unchanged (`checked`, `defaultChecked`, `onCheckedChange`, `closeOnClick`, `disabled`). It is a row with `label`, `description` and `icon` like `MenuItem`, and Select's check at the end of the row.

```tsx
<MenuCheckboxItem
  label="Status"
  checked={showStatus}
  onCheckedChange={setShowStatus}
/>
```

- As in Base UI, `closeOnClick` is `false`, so the menu stays open after a toggle.
- An unchecked row keeps its indicator's space, so labels in a mixed list stay aligned. A checked, disabled row keeps its check, dimmed with the row.
- `children` replace the `icon`, `label` and `description` block inside the row's `ListItem` wrapper, which stays, and drop the check drawn after it. Place a `MenuCheckboxItemIndicator` among them to keep the check. It is laid out with the rest of `children` inside that wrapper.
- `MenuCheckboxItemIndicator` wraps Base UI's `CheckboxItemIndicator` and defaults `keepMounted` to `true`, which is what holds the space.

### MenuRadioGroup and MenuRadioItem

`MenuRadioGroup` and `MenuRadioItem` wrap Base UI's `RadioGroup` and `RadioItem` and take their props unchanged: `value`, `defaultValue`, `onValueChange` and `disabled` on the group, and `value`, `closeOnClick` and `disabled` on the item. Choosing an item sets the group's value, checks it and unchecks its siblings.

```tsx
<MenuRadioGroup value={sort} onValueChange={setSort}>
  <MenuRadioItem value="name" label="Name" />
  <MenuRadioItem value="updated" label="Last updated" />
</MenuRadioGroup>
```

- The row is laid out exactly like a checkbox item's, with `label`, `description` and `icon` and the same check at the end, so radio and checkbox rows in one menu line up.
- As in Base UI, `closeOnClick` is `false`, so the menu stays open after a choice.
- An unselected row keeps its indicator's space. A selected, disabled row keeps its check, dimmed with the row.
- `children` take over the row as on `MenuCheckboxItem`. Place a `MenuRadioItemIndicator` among them to keep the check. It wraps Base UI's `RadioItemIndicator` and defaults `keepMounted` to `true`.

## Accessibility

- **A description is part of the row's name.** It is text inside the row, so `{ label: "Copy link", description: "Anyone with the link can view" }` is announced as "Copy link Anyone with the link can view".
- **A link entry is an `<a role="menuitem">`.** It renders through `MenuLinkItem`, Base UI's `LinkItem`, at any depth.
- **A separator has `role="separator"`.** The arrow keys skip it and it takes no highlight. It renders through `MenuSeparator`, Base UI's menu `Separator` drawn by the layout `Separator`.
- **A group has `role="group"`,** named by its `MenuGroupLabel`.
- **Checkbox and radio rows have their own roles.** `MenuCheckboxItem` renders `role="menuitemcheckbox"` and `MenuRadioItem` renders `role="menuitemradio"`.
- **A disabled row can still take keyboard focus.** It takes no pointer, and choosing it does nothing.
- **A new-window link gives no sign of it.** A `target="_blank"` passed through `LinkItemProps` adds no cue, so add one yourself, for example in the entry's `description`.
- **The trigger announces the open state.** It carries `aria-expanded`, so a trigger's label does not need to change when the menu opens.

## Gotchas

### Entries

- `value` is the row's key, so it must be unique among its siblings.
- An entry's `disabled` wins over the slot's.
- An entry's own `onClick` runs after `ItemProps.onClick`, which applies to every item, submenu items at any depth included.
- Checkbox items, radio items and groups are composed only. `items` does not express them.

### Link entries

- A link's `onClick` still runs, after `LinkItemProps.onClick`, and the link still navigates.
- A link cannot also open a submenu, and Base UI's `LinkItem` takes no `disabled`. An entry with `href` and `items`, or `href` and `disabled`, is a type error.
- A link entry closes the menu when clicked, as an action row does, so a router or hash link does not leave the modal menu open over the new view. Pass `LinkItemProps={{ closeOnClick: false }}` to keep it open.

### Separator entries

- A separator is the only entry kind with a `type`. It has no `value`, `label` or other content, and it is keyed by its position.
- Because a separator has no `label` or `value`, those fields read as `string | undefined` off a `MenuItemType`. `onClick` is not on a separator at all, so `item.onClick` does not compile until the entry is narrowed. Narrow with `item.type !== "separator"` before using `label` or `value` as a string or reading `onClick`.

### Submenu entries

- `SubmenuRootProps` and `SubmenuTriggerProps` reach every submenu at every depth at once. An `open` passed there controls all of them together. For state on one submenu, compose the parts.
- A `render` of your own on `SubmenuTrigger` replaces the `Group`, so layout props passed beside it reach your element as plain attributes.

### Trigger elements

- A function trigger is a button whatever it returns, because Menu owns that element. Returning a `Button` from one nests a button inside a button. For a `Button` whose label follows the state, control `open` through `RootProps` instead.
- A component element can't be inspected before it renders, so it is taken to be a button. Pass `nativeButton={false}` for one that isn't, such as a static `Text`. Otherwise Base UI warns, and the trigger is neither announced as a button nor opened by Enter and Space.

  ```tsx
  <Menu
    trigger={<Text>Actions</Text>}
    items={items}
    TriggerProps={{ nativeButton: false }}
  />
  ```

### Backdrop and modal

- Base UI's Root is modal by default, so page scroll is locked and outside pointers are blocked whether or not the page is dimmed.
- A non-modal menu, `RootProps={{ modal: false }}`, blocks nothing and draws no backdrop, whatever `backdrop` is set to.
- Only the root menu draws a backdrop, so a submenu opening over its parent does not darken the page a second time.
