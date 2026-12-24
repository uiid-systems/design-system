# Table

> A data table in a scrolling card. Pass it a list of records and it renders the header, rows and cells, or compose its parts when the markup needs more than one row per item.

```tsx
import { Table } from "@uiid/design-system";

<Table items={users} columns={["name", "email", "status"]} />;
```

`Table` is also exported from `@uiid/tables`. It sits in a [`Card`](../cards/card.md), selects rows with a [`Checkbox`](../forms/checkbox.md), and puts overflow actions in a [`Menu`](../navigation/menu.md).

## Examples

### Default

Pass the rows as `items`. Each item is a record. With no `columns`, every key of the first item is a column, in key order.

```tsx
export const Default = () => <Table<TableMockData> items={TABLE_MOCK_DATA} />;

const HEADERS: Record<string, string> = {
  name: "Customer",
  status: "Status",
  balance: "Balance (USD)",
};
```

### Columns and headers

`columns` picks the keys to show and their order. `formatHeader` renders a header cell from its key. Without it, the key is split into words with the first letter capitalised: `createdAt` becomes "Created At" and `first_name` becomes "First name".

```tsx
export const Columns = () => (
  <Table<TableMockData>
    items={TABLE_MOCK_DATA}
    columns={["name", "status", "balance"]}
    formatHeader={(column) => HEADERS[column]}
  />
);
```

### Formatting cells

`formatCell` renders a body cell from its value, column key and row. Handle the columns you care about and hand the rest to `defaultFormatCell`.

```tsx
export const FormatCell = () => (
  <Table<TableMockData>
    items={TABLE_MOCK_DATA}
    columns={["name", "email", "location"]}
    formatCell={(value, column, item) =>
      column === "email" ? (
        <a href={`mailto:${item.email}`}>{item.email}</a>
      ) : (
        defaultFormatCell(value)
      )
    }
  />
);
```

### Row treatments

`striped` shades every even body row, `bordered` rules a border between body rows, and `highlightOnHover` highlights the row under the pointer.

```tsx
export const Striped = () => (
  <Table<TableMockData>
    items={TABLE_MOCK_DATA}
    columns={["name", "email", "status"]}
    striped
    bordered
    highlightOnHover
  />
);
```

### Sizes

`size` is `xsmall`, `small`, `medium` (the default) or `large`. It sets row height, font size and cell padding, on the same steps the form controls use. The checkboxes and action buttons take the table's `size`.

```tsx
export const Sizes = () => (
  <Stack gap={6} w="full">
    {(["xsmall", "small", "medium", "large"] as const).map((size) => (
      <Table<TableMockData>
        key={size}
        size={size}
        items={TABLE_MOCK_DATA.slice(0, 2)}
        columns={["name", "email", "status"]}
        aria-label={`Customers, ${size}`}
        footer={size}
      />
    ))}
  </Stack>
);
```

### Selecting rows

`selectable` adds a header checkbox, which selects or clears every current row, and a checkbox per row. `getRowId` keys the selection by record, so it follows a row when `items` are sorted, filtered or paged. Control it with `selectedRows` and `onSelectedRowsChange`, or leave it uncontrolled.

```tsx
export const Selection = () => {
  const [selected, setSelected] = useState<TableRowId[]>(["2"]);

  return (
    <Table<TableMockData>
      items={TABLE_MOCK_DATA}
      columns={["name", "email", "status"]}
      selectable
      getRowId={(item) => item.id}
      getRowLabel={(item) => `Select ${item.name}`}
      selectedRows={selected}
      onSelectedRowsChange={setSelected}
      footer={`${selected.length} of ${TABLE_MOCK_DATA.length} selected`}
    />
  );
};
```

### Row actions

`actions` adds a column at the end of each row. `primary` actions are icon buttons named by their `tooltip`. `secondary` is an overflow menu behind an ellipsis button. Pass its `items` as a function of the row so each entry knows which row opened it.

```tsx
export const Actions = () => {
  const [last, setLast] = useState("No action yet");

  return (
    <Table<TableMockData>
      items={TABLE_MOCK_DATA}
      columns={["name", "email"]}
      actions={{
        primary: [
          {
            icon: StarIcon,
            tooltip: "Favorite",
            onClick: (item) => setLast(`Favorited ${item.name}`),
          },
          {
            icon: PencilIcon,
            tooltip: "Edit",
            onClick: (item) => setLast(`Editing ${item.name}`),
          },
        ],
        secondary: {
          items: (item) => [
            {
              label: "Copy email",
              value: "copy",
              onClick: () => setLast(`Copied ${item.email}`),
            },
            {
              label: "Deactivate",
              value: "deactivate",
              disabled: item.status === "Inactive",
              onClick: () => setLast(`Deactivated ${item.name}`),
            },
          ],
        },
      }}
      footer={<span role="status">{last}</span>}
    />
  );
};
```

### Sticky header and footer

`maxHeight` bounds the scroller so the body scrolls. `stickyHeader` and `stickyFooter` pin the header, select-all checkbox included, and the `footer` row while the body scrolls under them.

```tsx
export const StickyHeader = () => (
  <Table<TableMockData>
    items={[...TABLE_MOCK_DATA, ...TABLE_MOCK_DATA].map((item, index) => ({
      ...item,
      id: String(index),
    }))}
    getRowId={(item) => item.id}
    columns={["name", "email", "location"]}
    selectable
    striped
    maxHeight={240}
    stickyHeader
    stickyFooter
    footer="10 users"
  />
);
```

### Horizontal scroll

`minw` sets a minimum width in px. A narrower container scrolls the table sideways, and the card shows an edge shadow on whichever side has content past it.

```tsx
export const HorizontalScroll = () => (
  <Stack maxw={480} w="full">
    <Table<TableMockData> items={TABLE_MOCK_DATA} minw={768} bordered />
  </Stack>
);
```

### Composed

Build the table from its parts for markup the data-driven form can't express, such as grouped rows or cells that span columns. See [Composition](#composition).

```tsx
export const Composed = () => (
  <TableContainer>
    <TableRoot bordered aria-label="Customers by status">
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Location</TableHead>
          <TableHead>Balance</TableHead>
        </TableRow>
      </TableHeader>
      {STATUSES.map((status) => (
        <StatusGroup key={status} status={status} />
      ))}
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>{TABLE_MOCK_DATA.length} users</TableCell>
        </TableRow>
      </TableFooter>
    </TableRoot>
  </TableContainer>
);

const StatusGroup = ({ status }: { status: string }) => (
  <TableBody>
    <TableRow>
      <TableHead colSpan={3} scope="rowgroup">
        {status}
      </TableHead>
    </TableRow>
    {TABLE_MOCK_DATA.filter((item) => item.status === status).map((item) => (
      <TableRow key={item.id}>
        <TableCell>{item.name}</TableCell>
        <TableCell>{item.location}</TableCell>
        <TableCell>{item.balance}</TableCell>
      </TableRow>
    ))}
  </TableBody>
);
```

### Composed with selection

A composed table with selection sits inside a `TableSelectionProvider`. `useTableSelection` reads the same state for UI outside the table, such as a bulk-action bar.

```tsx
export const ComposedSelection = () => {
  const [selected, setSelected] = useState<TableRowId[]>([]);

  return (
    <TableSelectionProvider
      rowIds={TABLE_MOCK_DATA.map((item) => item.id)}
      selectedRows={selected}
      onSelectedRowsChange={setSelected}
    >
      <Stack gap={3} w="full">
        <Group gap={2} ay="center">
          <SelectAllButton />
        </Group>
        <TableContainer>
          <TableRoot highlightOnHover>
            <TableHeader>
              <TableRow>
                <TableCellCheckbox head />
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {TABLE_MOCK_DATA.map((item) => (
                <TableRow key={item.id}>
                  <TableCellCheckbox
                    rowId={item.id}
                    label={`Select ${item.name}`}
                  />
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.email}</TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={3}>{selected.length} selected</TableCell>
              </TableRow>
            </TableFooter>
          </TableRoot>
        </TableContainer>
      </Stack>
    </TableSelectionProvider>
  );
};
```

## Props

| Prop                   | Type                                         | Default              | Description                                                                                |
| ---------------------- | -------------------------------------------- | -------------------- | ------------------------------------------------------------------------------------------ |
| `items`                | `T[]`                                        | required             | The rows. Each item is a record.                                                           |
| `columns`              | `string[]`                                   | keys of `items[0]`   | The keys to show, in order.                                                                |
| `formatHeader`         | `(key) => ReactNode`                         | key split into words | Renders a header cell from its key.                                                        |
| `formatCell`           | `(value, column, item) => ReactNode`         | `defaultFormatCell`  | Renders a body cell.                                                                       |
| `size`                 | `"xsmall" \| "small" \| "medium" \| "large"` | `"medium"`           | Row height, font size and cell padding.                                                    |
| `striped`              | `boolean`                                    | `false`              | Shades every even body row.                                                                |
| `bordered`             | `boolean`                                    | `false`              | Rules a border between body rows.                                                          |
| `highlightOnHover`     | `boolean`                                    | `false`              | Highlights a body row under the pointer.                                                   |
| `minw`                 | `number`                                     | none                 | A minimum width in px. A narrower container scrolls the table sideways.                    |
| `maxHeight`            | `CSSProperties["maxHeight"]`                 | none                 | Bounds the scroller's height so the body scrolls.                                          |
| `stickyHeader`         | `boolean`                                    | `false`              | Pins the header while the body scrolls. Needs a bounded height.                            |
| `footer`               | `ReactNode`                                  | none                 | The content of a footer row whose one cell spans every column.                             |
| `stickyFooter`         | `boolean`                                    | `false`              | Pins the footer while the body scrolls. Needs `footer` and a bounded height.               |
| `selectable`           | `boolean`                                    | `false`              | Adds a checkbox column.                                                                    |
| `getRowId`             | `(item, index) => TableRowId`                | the row index        | The stable id of a row. It keys the row's selection and its React key. Ids must be unique. |
| `getRowLabel`          | `(item, index) => string`                    | `"Select row N"`     | The accessible name of a row's checkbox.                                                   |
| `selectedRows`         | `TableRowId[]`                               | none                 | The selected row ids (controlled). Pair with `onSelectedRowsChange`.                       |
| `defaultSelectedRows`  | `TableRowId[]`                               | none                 | The row ids selected at the start (uncontrolled).                                          |
| `onSelectedRowsChange` | `(selectedRows: TableRowId[]) => void`       | none                 | Fires with the selected row ids whenever the selection changes.                            |
| `actions`              | `{ primary?, secondary? }`                   | none                 | Per-row icon buttons and an overflow menu, in a column at the row's end.                   |

Every other prop, such as `className` or `aria-label`, goes to the `<table>` element (`TableRoot`).

`TableRowId` is `string | number`.

### `actions.primary`

A list of icon buttons. Each entry takes:

| Key       | Type                             | Default  | Description                                                           |
| --------- | -------------------------------- | -------- | --------------------------------------------------------------------- |
| `icon`    | `Icon`                           | required | The button's icon.                                                    |
| `tooltip` | `string`                         | required | The tooltip, which also names the button.                             |
| `onClick` | `(item: T) => void`              | none     | Fires with the row's item.                                            |
| `wrapper` | `(button, item) => ReactElement` | none     | Wraps the rendered button, for example in a link or a dialog trigger. |

### `actions.secondary`

The row's overflow menu.

| Key       | Type                                              | Default          | Description                                          |
| --------- | ------------------------------------------------- | ---------------- | ---------------------------------------------------- |
| `items`   | `MenuItemType[] \| ((item: T) => MenuItemType[])` | required         | The menu's entries, or a function of the row's item. |
| `icon`    | `Icon`                                            | an ellipsis      | Replaces the trigger's icon.                         |
| `tooltip` | `string`                                          | `"More options"` | Replaces the trigger's tooltip.                      |

### Parts

| Part                     | What it is                                                                             |
| ------------------------ | -------------------------------------------------------------------------------------- |
| `TableContainer`         | The scrolling card. Takes Card's props and `maxHeight`.                                |
| `TableRoot`              | The `<table>`. Takes `size`, `striped`, `bordered`, `highlightOnHover` and `minw`.     |
| `TableHeader`            | `<thead>`.                                                                             |
| `TableBody`              | `<tbody>`.                                                                             |
| `TableFooter`            | `<tfoot>`.                                                                             |
| `TableRow`               | `<tr>`, rendered through `Box`.                                                        |
| `TableHead`              | `<th>`. Takes `collapse`.                                                              |
| `TableCell`              | `<td>`. Takes `collapse`.                                                              |
| `TableCellCheckbox`      | A header or row selection checkbox in a collapsed cell. Needs a selection provider.    |
| `TableCellActions`       | A row's actions cell. Takes the same `actions` object Table takes, and the row `item`. |
| `TableCellDropdown`      | The overflow menu button used by `TableCellActions`.                                   |
| `TableSelectionProvider` | Holds row selection for a composed table.                                              |
| `useTableSelection`      | Reads the nearest provider's selection.                                                |

### TableCellCheckbox

| Prop    | Type                                         | Default          | Description                                                                       |
| ------- | -------------------------------------------- | ---------------- | --------------------------------------------------------------------------------- |
| `head`  | `boolean`                                    | `false`          | Renders the header's select-all checkbox.                                         |
| `rowId` | `TableRowId`                                 | none             | The row's id, matching one of the provider's `rowIds`. Wins over `index`.         |
| `index` | `number`                                     | none             | The row index. Keys the selection without `rowId`, and numbers the default label. |
| `label` | `string`                                     | `"Select row N"` | The accessible name of a row checkbox.                                            |
| `size`  | `"xsmall" \| "small" \| "medium" \| "large"` | none             | The checkbox's control size. Table passes its own `size`.                         |

### TableSelectionProvider

| Prop                   | Type                                   | Default | Description                                                             |
| ---------------------- | -------------------------------------- | ------- | ----------------------------------------------------------------------- |
| `rowIds`               | `TableRowId[]`                         | none    | The current rows' ids. Pass this or `count`.                            |
| `count`                | `number`                               | none    | The number of current rows, keyed by index from 0 to `count - 1`.       |
| `selectedRows`         | `TableRowId[]`                         | none    | The selected row ids (controlled).                                      |
| `defaultSelectedRows`  | `TableRowId[]`                         | none    | The row ids selected at the start (uncontrolled).                       |
| `onSelectedRowsChange` | `(selectedRows: TableRowId[]) => void` | none    | Fires with the selected row ids whenever a row or all rows are toggled. |

## Cells

`defaultFormatCell` decides what an unformatted value renders as:

| Value                                                           | Renders                                           |
| --------------------------------------------------------------- | ------------------------------------------------- |
| A React element                                                 | Itself                                            |
| A string, number, bigint or boolean                             | Text                                              |
| An object with its own string form, such as a `Date` or a `URL` | That string                                       |
| An array                                                        | Its entries, only when every entry is a primitive |
| `null`, `undefined`, a plain object, a function, a symbol       | An empty cell                                     |

It is exported so a `formatCell` can handle the columns it cares about and hand the rest back:

```tsx
<Table
  items={users}
  formatCell={(value, column) =>
    column === "joined" && value instanceof Date
      ? value.toLocaleDateString()
      : defaultFormatCell(value)
  }
/>
```

## Selection

```tsx
<Table
  items={users}
  selectable
  getRowId={(user) => user.id}
  selectedRows={selected}
  onSelectedRowsChange={setSelected}
/>
```

`onSelectedRowsChange` receives the current rows' ids in row order, then any selected ids that match no current row (an off-screen page, a filtered-out record) in the order they were selected. Those ids stay selected but don't count toward the header checkbox, and select-all adds or removes only the current rows.

## Actions

```tsx
<Table
  items={users}
  actions={{
    primary: [{ icon: PencilIcon, tooltip: "Edit", onClick: editUser }],
    secondary: {
      items: (user) => [
        { label: "Delete", value: "delete", onClick: () => remove(user) },
      ],
    },
  }}
/>
```

Each `primary` action is a ghost icon button. `secondary` is a [`Menu`](../navigation/menu.md) behind an ellipsis button. Pass `items` as a list, or as a function of the row so each entry's `onClick` knows which row opened it.

## Scrolling

The table is as wide as its container and scrolls inside its card. `minw` floors it, so a narrower container scrolls it sideways, and the card paints an edge shadow on whichever side has content past it. `maxHeight` bounds the scroller's height for a vertically scrolling body.

```tsx
<Table
  items={users}
  maxHeight={320}
  stickyHeader
  stickyFooter
  footer="42 users"
/>
```

## Composition

Compose the parts when the data-driven form can't express the markup, such as grouped rows or cells that span columns:

```tsx
import {
  TableBody,
  TableCell,
  TableContainer,
  TableFooter,
  TableHead,
  TableHeader,
  TableRoot,
  TableRow,
} from "@uiid/design-system";

<TableContainer>
  <TableRoot bordered>
    <TableHeader>
      <TableRow>
        <TableHead>Name</TableHead>
        <TableHead>Balance</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableCell>Ada</TableCell>
        <TableCell>$1,250.00</TableCell>
      </TableRow>
    </TableBody>
    <TableFooter>
      <TableRow>
        <TableCell colSpan={2}>1 user</TableCell>
      </TableRow>
    </TableFooter>
  </TableRoot>
</TableContainer>;
```

- **Grouped rows.** Render one `TableBody` per group and start it with a header row whose `TableHead` spans the columns and has `scope="rowgroup"`, so it labels only its own group's rows.
- **Table options.** `TableRoot` takes `size`, `striped`, `bordered`, `highlightOnHover` and `minw`, and `TableContainer` takes `maxHeight`.
- **Sticky header or footer.** Set `data-sticky` on `TableHeader` or `TableFooter`.
- **Narrow columns.** `TableHead` and `TableCell` take `collapse`, which shrinks the column to its content, as the checkbox and action columns do.

### Selection in a composed table

Wrap the table in `TableSelectionProvider` and give it the row ids, or a `count` to key rows by index. Put a `TableCellCheckbox head` in the header row and a `TableCellCheckbox` with each row's `rowId` (or `index`) in its row. The provider takes the same `selectedRows`, `defaultSelectedRows` and `onSelectedRowsChange` as Table.

```tsx
<TableSelectionProvider rowIds={users.map((user) => user.id)}>
  <TableContainer>
    <TableRoot>
      <TableHeader>
        <TableRow>
          <TableCellCheckbox head />
          <TableHead>Name</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCellCheckbox rowId={user.id} label={`Select ${user.name}`} />
            <TableCell>{user.name}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </TableRoot>
  </TableContainer>
</TableSelectionProvider>
```

`useTableSelection` reads the provider's state for UI outside the table, such as a bulk-action bar: `allSelected`, `someSelected`, `isSelected(id)`, `toggleAll(checked)` and `toggleRow(id, checked)`.

## Styling

| Slot              | Element                                   |
| ----------------- | ----------------------------------------- |
| `table-container` | The card around the table                 |
| `table-scroller`  | The card's inner container, which scrolls |
| `table-root`      | `<table>`                                 |
| `table-header`    | `<thead>`                                 |
| `table-body`      | `<tbody>`                                 |
| `table-footer`    | `<tfoot>`                                 |
| `table-row`       | `<tr>`                                    |
| `table-head`      | `<th>`                                    |
| `table-cell`      | `<td>`                                    |

## Accessibility

- **Name the table.** Pass `aria-label` or `aria-labelledby`, which reaches the `<table>`, so a screen reader can tell several tables apart.
- **The header checkbox is named "Select all rows".** It shows a mixed state while only some rows are selected.
- **Row checkboxes are named "Select row N",** unless `getRowLabel`, or a composed checkbox's `label`, names them.
- **The actions column has a header.** It holds a visually hidden "Row actions" label.
- **An action button's `tooltip` is its accessible name.**

## Gotchas

- Without `getRowId` a row is keyed by its index, so a selection stays on the same position when `items` are sorted or filtered. Pass `getRowId` to key it by record.
- `stickyHeader` and `stickyFooter` do nothing without a bounded height. Pass `maxHeight`, or constrain the container.
- `TableCellCheckbox` and `useTableSelection` throw outside a `TableSelectionProvider`.
- A composed `TableCellCheckbox` with a `rowId` and neither `label` nor `index` is named "Select row", the same for every row.
