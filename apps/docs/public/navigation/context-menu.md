# ContextMenu

> A menu that opens at the pointer when an area is right-clicked or long-pressed. It takes the same entries as Menu.

```tsx
import { Card, ContextMenu } from "@uiid/design-system";

<ContextMenu items={items} PopupProps={{ "aria-label": "Report actions" }}>
  <Card tabIndex={0} title="Quarterly report" />
</ContextMenu>;
```

`ContextMenu` is also exported from `@uiid/navigation`. Use it to put actions on a thing itself rather than behind a button: a card, a file, a table row, a canvas. For a menu that opens from a trigger button, use [`Menu`](/navigation/menu.md).

`items` is the same `MenuItemType[]` array `Menu` takes, and the rows render through the same function. Everything [Menu's README](/navigation/menu.md) says about entries holds here.

## Examples

### Over a card

`children` is the area that opens the menu. The card takes `tabIndex={0}` so a keyboard can focus it, and the popup is named through `PopupProps`, since a context menu has no trigger button to name it. The same `items` sit behind a `Menu` button beside the card, outside the ContextMenu, so the actions are not reachable only by right-click.

```tsx
export const OverCard = () => (
  <Group gap={2} ay="start">
    <ContextMenu
      items={REPORT_ACTIONS}
      PopupProps={{ "aria-label": "Report actions" }}
    >
      <Card
        tabIndex={0}
        title="Quarterly report"
        description="Right-click, or use the actions button."
      />
    </ContextMenu>
    <Menu
      align="end"
      trigger={
        <Button variant="ghost" shape="square" tooltip="Report actions">
          <EllipsisVerticalIcon />
        </Button>
      }
      items={REPORT_ACTIONS}
    />
  </Group>
);

/* Submenus nest to any depth, and descriptions, links and separators render
   exactly as they do in Menu, because the rows come from the same function. */
const FILE_ACTIONS: MenuItemType[] = [
  {
    label: "Download",
    value: "download",
    icon: DownloadIcon,
    description: "As a PDF",
  },
  {
    label: "Share",
    value: "share",
    icon: Share2Icon,
    items: [
      { label: "Copy link", value: "copy-link", icon: CopyIcon },
      {
        label: "Invite",
        value: "invite",
        items: [
          { label: "Design team", value: "design" },
          { label: "Engineering", value: "engineering" },
        ],
      },
    ],
  },
  {
    label: "Move to",
    value: "move",
    icon: FolderInputIcon,
    items: [
      { label: "Inbox", value: "inbox" },
      { type: "separator" },
      { label: "Archive", value: "archive", icon: ArchiveIcon },
    ],
  },
  { type: "separator" },
  {
    label: "Open in the viewer",
    value: "viewer",
    icon: EyeIcon,
    href: "#viewer",
  },
];
```

### Submenus, links and separators

An entry with `items` opens a submenu beside it, to any depth. An entry with `href` is a real link, `{ type: "separator" }` draws a line, and `description` is a second line under the label. They render exactly as they do in Menu.

```tsx
export const WithSubmenus = () => (
  <Group gap={2} ay="start">
    <ContextMenu
      items={FILE_ACTIONS}
      PopupProps={{ "aria-label": "File actions" }}
    >
      <Card
        tabIndex={0}
        title="brand-guidelines.pdf"
        description="Right-click, or use the actions button."
      />
    </ContextMenu>
    <Menu
      align="end"
      trigger={
        <Button variant="ghost" shape="square" tooltip="File actions">
          <EllipsisVerticalIcon />
        </Button>
      }
      items={FILE_ACTIONS}
    />
  </Group>
);
```

### Without a backdrop

The page dims behind the open menu. `backdrop={false}` leaves it undimmed. The menu is still modal, so outside pointers stay blocked and page scroll stays locked while it is open.

```tsx
export const WithoutBackdrop = () => (
  <Group gap={2} ay="start">
    <ContextMenu
      items={REPORT_ACTIONS}
      backdrop={false}
      PopupProps={{ "aria-label": "Report actions" }}
    >
      <Card
        tabIndex={0}
        title="Quarterly report"
        description="Right-click: the page stays undimmed."
      />
    </ContextMenu>
    <Menu
      align="end"
      backdrop={false}
      trigger={
        <Button variant="ghost" shape="square" tooltip="Report actions">
          <EllipsisVerticalIcon />
        </Button>
      }
      items={REPORT_ACTIONS}
    />
  </Group>
);
```

### Composed from parts

Only the root, trigger and positioner are ContextMenu's own. The portal, popup, items and submenu are Menu's parts. See [Composition](#composition).

```tsx
export const Composed = () => (
  <Group gap={2} ay="start">
    <ContextMenuRoot>
      <ContextMenuTrigger>
        <Card
          tabIndex={0}
          title="Quarterly report"
          description="Right-click, or use the actions button."
        />
      </ContextMenuTrigger>
      <MenuPortal>
        <MenuBackdrop />
        <ContextMenuPositioner>
          <MenuPopup aria-label="Report actions">
            <MenuItem label="Rename" icon={PencilIcon} />
            <MenuItem label="Duplicate" icon={CopyIcon} />
            <SubmenuRoot>
              <SubmenuTrigger label="Move to" />
              <MenuPortal>
                <MenuPositioner>
                  <MenuPopup>
                    <MenuItem label="Inbox" />
                    <MenuItem label="Archive" />
                  </MenuPopup>
                </MenuPositioner>
              </MenuPortal>
            </SubmenuRoot>
            <MenuSeparator />
            <MenuItem label="Delete" icon={Trash2Icon} />
          </MenuPopup>
        </ContextMenuPositioner>
      </MenuPortal>
    </ContextMenuRoot>
    <Menu
      align="end"
      trigger={
        <Button variant="ghost" shape="square" tooltip="Report actions">
          <EllipsisVerticalIcon />
        </Button>
      }
      items={REPORT_ACTIONS}
    />
  </Group>
);
```

### Rendered trigger

With `render`, an element is the trigger itself rather than a child of the trigger's `<div>`, so `tabIndex` goes on the rendered element. In real use, pair the area with a visible control for the same actions.

```tsx
export const RenderedTrigger = () => (
  <ContextMenuRoot>
    <ContextMenuTrigger
      render={
        <Card
          tabIndex={0}
          title="Shared folder"
          description="Right-click me."
        />
      }
    />
    <MenuPortal>
      <MenuBackdrop />
      <ContextMenuPositioner>
        <MenuPopup aria-label="Folder actions">
          <MenuItem label="Open" />
          <MenuItem label="Share" />
        </MenuPopup>
      </ContextMenuPositioner>
    </MenuPortal>
  </ContextMenuRoot>
);
```

### Disabled

`disabled` on the root stops the menu opening and leaves the browser's own context menu in place. On `ContextMenu`, pass it as `RootProps={{ disabled: true }}`.

```tsx
export const Disabled = () => (
  <ContextMenuRoot disabled>
    <ContextMenuTrigger>
      <Card title="Locked">
        <Text>Right-click shows the browser's menu.</Text>
      </Card>
    </ContextMenuTrigger>
    <MenuPortal>
      <ContextMenuPositioner>
        <MenuPopup aria-label="Locked actions">
          <MenuItem label="Edit" />
        </MenuPopup>
      </ContextMenuPositioner>
    </MenuPortal>
  </ContextMenuRoot>
);
```

## Props

| Prop       | Type             | Default  | Description                                                                    |
| ---------- | ---------------- | -------- | ------------------------------------------------------------------------------ |
| `items`    | `MenuItemType[]` | required | The entries, the same array [`Menu`](/navigation/menu.md) takes.               |
| `children` | `ReactNode`      | required | The area that opens the menu on right-click or long-press.                     |
| `backdrop` | `boolean`        | `true`   | Dims the page behind the open menu. Visual only: the menu is modal either way. |

`ContextMenu` takes no other props directly. There is no `trigger`, `side` or `align`: the popup opens at the pointer. Everything else goes to Base UI through the slot props below.

### Slot props

A slot for an element ContextMenu fills omits the keys it fills, so passing one there is a type error: the trigger's content is `children`, every row's content comes from `items`, and ContextMenu fills every portal, positioner and popup itself. `RootProps` stays wide, and `BackdropProps` omits nothing, since the backdrop has no content.

| Slot                     | Reaches                                                          | Takes no                                           |
| ------------------------ | ---------------------------------------------------------------- | -------------------------------------------------- |
| `RootProps`              | The root `ContextMenuRoot`                                       |                                                    |
| `TriggerProps`           | The trigger around `children`                                    | `children`                                         |
| `PortalProps`            | The root portal and every submenu's portal                       | `children`                                         |
| `BackdropProps`          | The backdrop                                                     |                                                    |
| `PositionerProps`        | The root `ContextMenuPositioner`                                 | `children`                                         |
| `PopupProps`             | The root popup                                                   | `children`                                         |
| `ItemProps`              | Every action row, at every depth                                 | `label`, `icon`, `description`, `children`         |
| `LinkItemProps`          | Every link row (each entry with an `href`), at every depth       | `href`, `label`, `icon`, `description`, `children` |
| `SeparatorProps`         | Every separator, at every depth                                  | `children`                                         |
| `SubmenuRootProps`       | Every submenu root, at every depth                               | `children`                                         |
| `SubmenuTriggerProps`    | Every submenu trigger, at every depth                            | `label`, `icon`, `description`, `children`         |
| `SubmenuPositionerProps` | Every submenu's positioner, at every depth, and never the root's | `children`                                         |
| `SubmenuPopupProps`      | Every submenu's popup, at every depth, and never the root's      | `children`                                         |

- `RootProps` takes Base UI's root props (`open`, `defaultOpen`, `onOpenChange`, `disabled`, `loopFocus` and the rest).
- `PortalProps={{ container }}` renders the whole menu inside that container.
- `PopupProps` and `SubmenuPopupProps` take the layout props the popup's `Card` accepts (`p`, `gap`, `w`) and a palette `color`.

## Composition

Base UI's [Context Menu](https://base-ui.com/react/components/context-menu) adds only a root, a trigger and a positioner to Menu. Its popup, items, groups, separators and submenus are Menu's own. So there are three `ContextMenu*` parts, and everything else is a Menu part: `MenuPortal`, `MenuBackdrop`, `MenuPopup`, `MenuItem`, `MenuLinkItem`, `MenuSeparator`, `MenuGroup`, `MenuGroupLabel`, `MenuCheckboxItem`, `MenuCheckboxItemIndicator`, `MenuRadioGroup`, `MenuRadioItem`, `MenuRadioItemIndicator`, `SubmenuRoot` and `SubmenuTrigger`.

Compose them for a menu `items` cannot express, such as one with checkbox or radio rows or groups. A submenu inside a context menu keeps Menu's `MenuPositioner`, which places it beside its trigger row.

```tsx
<ContextMenuRoot>
  <ContextMenuTrigger>
    <Card tabIndex={0} title="Quarterly report" />
  </ContextMenuTrigger>
  <MenuPortal>
    <MenuBackdrop />
    <ContextMenuPositioner>
      <MenuPopup aria-label="Report actions">
        <MenuItem label="Rename" onClick={onRename} />
        <SubmenuRoot>
          <SubmenuTrigger label="Move to" />
          <MenuPortal>
            <MenuPositioner>
              <MenuPopup>
                <MenuItem label="Archive" />
              </MenuPopup>
            </MenuPositioner>
          </MenuPortal>
        </SubmenuRoot>
      </MenuPopup>
    </ContextMenuPositioner>
  </MenuPortal>
</ContextMenuRoot>
```

| Part                    | Data slot                 | What it is for                                               |
| ----------------------- | ------------------------- | ------------------------------------------------------------ |
| `ContextMenuRoot`       | none                      | State and context. Renders no element.                       |
| `ContextMenuTrigger`    | `context-menu-trigger`    | The area that opens the menu on right-click or a long press. |
| `ContextMenuPositioner` | `context-menu-positioner` | Places the popup at the pointer.                             |

### ContextMenuRoot

`ContextMenuRoot` wraps Base UI's `ContextMenu.Root` and takes its props unchanged (`open`, `defaultOpen`, `onOpenChange`, `disabled`, `loopFocus` and the rest). `disabled` stops the menu opening and leaves the browser's own context menu in place.

### ContextMenuTrigger

`ContextMenuTrigger` wraps Base UI's `ContextMenu.Trigger`. Base UI renders it as a `<div>` around its children. That `<div>` is `display: contents`, so it draws no box and the area keeps exactly the size and place it has in its parent's layout, a stretched flex item included.

Pass `render` to make an element the trigger itself instead:

```tsx
<ContextMenuTrigger render={<Card tabIndex={0} title="Shared folder" />} />
```

The rendered element keeps its own box and does not take the `display: contents` class. On `ContextMenu`, do the same with `TriggerProps={{ render: <TableRow tabIndex={0} /> }}`, and `children` then render inside that element. Use this where a `<div>` cannot go, such as around a table row.

While the menu is open the trigger carries `data-popup-open`.

### ContextMenuPositioner

`ContextMenuPositioner` wraps Base UI's `ContextMenu.Positioner` and takes its props unchanged. The popup opens at the pointer, with Base UI's own offsets for a context menu. It keeps 16px clear of the viewport edges (`collisionPadding`), as `MenuPositioner` does, so near an edge it shifts or flips to stay on screen.

## Accessibility

- **The popup needs a name.** A context menu has no trigger button to name its popup, so `MenuPopup` renders `role="menu"` with no accessible name of its own. Pass one: `PopupProps={{ "aria-label": "Report actions" }}` on `ContextMenu`, or `<MenuPopup aria-label="Report actions">` when composing.
- **The area must be focusable for a keyboard to open the menu.** The menu opens on a `contextmenu` event, which fires on the focused element, so a keyboard opens it only when focus is inside the area. Make the area focusable, or put a focusable element inside it. A `Card` with no link takes `tabIndex={0}`, and so does a `TableRow` rendered as the trigger. Focus returns to that element when the menu closes.
- **Not every platform has a key for it.** On Windows and Linux, Shift+F10 or the Menu key sends the event. macOS browsers have no such key. There, only VoiceOver's VO+Shift+M opens the menu from the keyboard.
- **A context menu should not be the only way to reach an action.** Put the same actions behind a visible control beside the area, such as a `Menu` button given the same `items`.
- **Focusable table rows have two costs.** Each row is a tab stop, so a long table puts many stops between the user and what follows it. There, rely on the control beside the table and leave the rows unfocusable. And Table has no row focus style, so a focused row shows only the browser's default outline, which some browsers clip or do not draw on a table row.

## Gotchas

### Entries

- An action entry's `onClick` runs after `ItemProps.onClick`, and the menu closes.
- A link entry's `onClick` runs after `LinkItemProps.onClick`, the link navigates, and the menu closes through `closeOnClick`. `LinkItemProps={{ closeOnClick: false }}` turns that off.

### The trigger area

- The default trigger has no box, so a `tabIndex` or `role` passed to it lands on an element nothing can see or click. Put `tabIndex` on the child, or pass `render` so the focusable element is the trigger.
- A background or outline keyed on `data-popup-open` paints nothing on the default trigger. To style the open area, target its child or use `render`.
- Keep the visible control for the same actions outside `ContextMenu`, or outside `ContextMenuTrigger` and `ContextMenuRoot` when composing. React events bubble through portals, so a right-click in a dropdown opened from inside the area would also open the context menu over it. For table rows, one button beside the table with a submenu per row keeps the control outside every row.
- The trigger and positioner merge a `className` with their own class, so each takes `className` as a string. Style their state through the `data-*` attributes Base UI sets.

### Backdrop and modal

- A context menu is always modal. Base UI's `ContextMenu.Root` takes no `modal`, so outside pointers are blocked and page scroll is locked whether or not the page is dimmed. `backdrop` is the only switch, and `RootProps={{ modal: false }}` is a type error.
- Only the root menu draws a backdrop, never a submenu.
