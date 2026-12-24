# Pagination

> Page controls in one bordered row. By default it shows a "Page X of Y" label with First, Previous, Next and Last buttons, and it can show a window of page numbers instead.

```tsx
import { Pagination } from "@uiid/design-system";

<Pagination totalPages={31} page={page} onPageChange={setPage} />;
```

`Pagination` is also exported from `@uiid/navigation`.

## Examples

### Compact

The default layout is a "Page X of Y" label, then First, Previous, Next and Last icon buttons. Without `page` it keeps its own state and starts on page 1, or on `defaultPage`. First and Previous are disabled on page 1, and Next and Last on the last page.

```tsx
export const Compact = () => <Pagination totalPages={31} />;
```

### Numbered

`spread` switches to the numbered layout: Previous, a window of page numbers, then Next. Its value is how many pages show on each side of the current one. The first and last pages are always in the window, so there is no label and no First or Last. See [Numbered window](#numbered-window) for how the window is built.

```tsx
export const Numbered = () => (
  <Pagination totalPages={31} defaultPage={6} spread={1} />
);
```

### Controlled

`page` and `onPageChange` hold the current page in your own state. A click only calls `onPageChange`, and the label and current page follow the `page` prop.

```tsx
export const Controlled = () => {
  const [page, setPage] = useState(1);

  return (
    <Stack gap={3}>
      <Pagination totalPages={31} page={page} onPageChange={setPage} />
      <Text size={-1} emphasis="muted">
        Page in parent state: {page}
      </Text>
    </Stack>
  );
};
```

### As links

`renderLink` is called with each enabled control's target page and returns the element to render it as. Use it for URL-driven pages, so middle-click, open in new tab and router prefetch work. In the numbered layout every page number is a link too.

```tsx
export const Links = () => (
  <Stack gap={4}>
    <Pagination
      totalPages={31}
      defaultPage={6}
      renderLink={(page) => <a href={`#page-${page}`} />}
    />
    <Pagination
      totalPages={31}
      defaultPage={6}
      spread={1}
      renderLink={(page) => <a href={`#page-${page}`} />}
    />
  </Stack>
);
```

Drive `page` from the URL and there is no state to keep in sync:

```tsx
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const page = Number(useSearchParams().get("page") ?? 1);

<Pagination
  totalPages={31}
  page={page}
  spread={1}
  renderLink={(target) => <Link href={`?page=${target}`} />}
/>;
```

## Props

| Prop           | Type                             | Default  | Description                                                                                     |
| -------------- | -------------------------------- | -------- | ----------------------------------------------------------------------------------------------- |
| `totalPages`   | `number`                         | required | The total number of pages. A value below 1 is treated as 1.                                     |
| `page`         | `number`                         | none     | The current page when you control it, starting at 1. Out-of-range values are clamped.           |
| `defaultPage`  | `number`                         | `1`      | The first page shown when `page` is not set.                                                    |
| `onPageChange` | `(page: number) => void`         | none     | Called with the target page when a control is activated. Never called for the current page.     |
| `spread`       | `number`                         | none     | Pages shown on each side of the current page. Setting it switches to the numbered layout.       |
| `renderLink`   | `(page: number) => ReactElement` | none     | Returns the element each enabled control renders as, a link to `page`. It must carry an `href`. |

Every other prop, including `Group` layout props and `aria-label`, goes to the root `<nav>`.

### PaginationButton

`PaginationButton` is the control every cell renders: a small `ghost` [`Button`](../buttons/button.md). Use it to build a pager by hand.

| Prop     | Type      | Default | Description                                                                              |
| -------- | --------- | ------- | ---------------------------------------------------------------------------------------- |
| `active` | `boolean` | none    | Marks the current page. The button takes the filled treatment and `aria-current="page"`. |

Every other prop goes to the `Button`. An `aria-current` you pass wins over the one `active` sets.

## Numbered window

The window holds the first and last pages, plus `spread` pages on each side of the current one. A gap of two or more pages collapses to an ellipsis. A gap of exactly one page shows that page, since an ellipsis would take the same space.

The window has the same number of slots on every page: `2 × spread + 5`, or `totalPages` when that is fewer. Paging never moves the Previous and Next buttons. Near either end, the gap on that side has no pages left to hide, so the window takes its slot back and reaches one page further into the middle:

| `spread` | Page 1 of 31           | Page 6 of 31           | Page 31 of 31                |
| -------- | ---------------------- | ---------------------- | ---------------------------- |
| `0`      | `[1] 2 3 … 31`         | `1 … [6] … 31`         | `1 … 29 30 [31]`             |
| `1`      | `[1] 2 3 4 5 … 31`     | `1 … 5 [6] 7 … 31`     | `1 … 27 28 29 30 [31]`       |
| `2`      | `[1] 2 3 4 5 6 7 … 31` | `1 … 4 5 [6] 7 8 … 31` | `1 … 25 26 27 28 29 30 [31]` |

Page numbers keep a square minimum and grow for longer numbers, so page 100 doesn't clip. An ellipsis takes the same square minimum, so a number trading places with a gap doesn't resize the row.

## Styling

The control is one surface. The `<nav>` is a panel: a bordered, filled row sized to its contents. Every control inside it is a cell that butts against its neighbour with a hairline between them. Cells stay transparent until hovered, and the current page is the only fill, so the panel reads as a single control with a selected cell.

| Data slot             | Element                                       |
| --------------------- | --------------------------------------------- |
| `pagination`          | The root `<nav>`, which is the panel.         |
| `pagination-label`    | The "Page X of Y" live region. Compact only.  |
| `pagination-ellipsis` | A collapsed gap in the window. Numbered only. |
| `button`              | Each icon control and page number.            |

The root also carries `data-layout`, which is `compact` or `numbered`, for styling the two layouts apart.

## Accessibility

- **The root is a `<nav>` landmark labelled "Pagination".** Pass `aria-label` to rename it when a page has more than one.
- **Page changes are announced.** The "Page X of Y" label is `aria-live="polite"`.
- **Each icon control has a name and a matching tooltip.** The names are "First page", "Previous page", "Next page" and "Last page".
- **Page numbers are named "Page N"** and have no tooltip. The current page has `aria-current="page"`, including when it is a link.
- **Ellipses are `aria-hidden`.** They are visual only.
- **With `renderLink`, enabled controls are announced as links** and listed with the page's links. Disabled ones stay disabled buttons.

## Gotchas

### Paging

- `page` and `defaultPage` are clamped to the range 1 to `totalPages`, so `page={99}` on 10 pages shows page 10.
- `totalPages` of 0 shows "Page 1 of 1" with every control disabled.
- Clicking the current page number does nothing and doesn't call `onPageChange`.

### Links

- The element `renderLink` returns must carry an `href`. Button renders an element with an `href` as a real link. Without one it falls back to a `role="button"` element.
- Disabled controls skip `renderLink` and stay disabled buttons, so there is never a link to an out-of-range page.
- The element's own handlers still fire. The page change and `onPageChange` run first, then the element's `onClick`.
- A click that opens the link elsewhere runs the element's `onClick` but skips the page change, so this tab stays on its page. That is a click with Cmd, Ctrl, Shift or Alt held, or on a link with a `target` other than `_self`.

### Building a pager by hand

- A bare `PaginationButton` is a plain button. The panel's border and the hairlines between cells come from `Pagination`'s own stylesheet.
- With a `render`, `PaginationButton` runs its `onClick` only when the link opens in this tab.
- Supply what `Pagination` sets itself: an `aria-label` on every cell, such as "Page 6" on a number and "Next page" on an icon, and a `<nav>` around the cells with its own `aria-label`.
