# Breadcrumbs

> A trail of links from the site root to the current page. Every crumb but the last is a link, and the last is marked as the current page.

```tsx
import { Breadcrumbs } from "@uiid/design-system";

<Breadcrumbs
  items={[
    { label: "Home", value: "/" },
    { label: "Components", value: "/components" },
    { label: "Breadcrumbs", value: "/components/breadcrumbs" },
  ]}
/>;
```

`Breadcrumbs` is also exported from `@uiid/navigation`. Use it to show where the current page sits in a hierarchy.

## Examples

### Basic

Pass `items`, root first. Each item has a `label` and a `value`, which is the crumb's `href`. The last item is the current page and renders as plain text.

```tsx
export const Basic = () => (
  <Breadcrumbs
    items={[
      { label: "Home", value: "#home" },
      { label: "Components", value: "#components" },
      { label: "Breadcrumbs", value: "#breadcrumbs" },
    ]}
  />
);
```

### With an icon

An item's `icon` is drawn before its label.

```tsx
export const WithIcon = () => (
  <Breadcrumbs
    items={[
      { label: "Home", value: "#home", icon: HomeIcon },
      { label: "Components", value: "#components" },
      { label: "Breadcrumbs", value: "#breadcrumbs" },
    ]}
  />
);
```

### Router links

`linkAs` is the component each link renders as, such as Next.js `Link`. It receives `href` and `children`.

```tsx
import Link from "next/link";

<Breadcrumbs items={items} linkAs={Link} />;
```

### Composed from parts

Build the trail by hand from the parts when you need something the `items` array can't express, such as a custom separator. See [Composition](#composition).

```tsx
export const Composed = () => (
  <BreadcrumbsContainer>
    <BreadcrumbsList>
      <BreadcrumbsItem>
        <a href="#home">Home</a>
      </BreadcrumbsItem>
      <BreadcrumbsSeparator>›</BreadcrumbsSeparator>
      <BreadcrumbsItem aria-current="page">Breadcrumbs</BreadcrumbsItem>
    </BreadcrumbsList>
  </BreadcrumbsContainer>
);
```

## Props

| Prop     | Type                    | Default  | Description                                                            |
| -------- | ----------------------- | -------- | ---------------------------------------------------------------------- |
| `items`  | `BreadcrumbsItemData[]` | required | The trail, root first. The last item is the current page.              |
| `linkAs` | `ComponentType \| "a"`  | `"a"`    | The component each link renders as. It receives `href` and `children`. |

Every other prop, including `Box` layout props and `aria-label`, goes to the root `<nav>`.

### BreadcrumbsItemData

| Prop    | Type     | Default  | Description                                                    |
| ------- | -------- | -------- | -------------------------------------------------------------- |
| `label` | `string` | required | The crumb's text.                                              |
| `value` | `string` | required | The crumb's `href`. Also its React key, so keep values unique. |
| `icon`  | `Icon`   | none     | An icon shown before the label.                                |

## Composition

The parts build the same markup by hand.

| Part                   | Data slot               | What it is for                                                                                                                     |
| ---------------------- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `BreadcrumbsContainer` | `breadcrumbs`           | The root `<nav>`. Takes `Box` layout props.                                                                                        |
| `BreadcrumbsList`      | `breadcrumbs-list`      | The `<ol>`. It is a wrapping `Group`, so it takes Group's layout props, plus the `<ol>` attributes `start`, `reversed` and `type`. |
| `BreadcrumbsItem`      | `breadcrumbs-item`      | A crumb's `<li>`. Put a link or plain text inside it.                                                                              |
| `BreadcrumbsSeparator` | `breadcrumbs-separator` | The `<li>` between two crumbs. Renders `/` unless given children.                                                                  |

## Accessibility

- **The root is a `<nav>` landmark labelled "breadcrumbs".** Pass `aria-label` to rename it.
- **The last crumb is the current page.** It is plain text, not a link, and its `<li>` has `aria-current="page"`.
- **Separators are hidden from screen readers.** They are `aria-hidden` and `role="presentation"`, so only the crumbs are read.

## Gotchas

- A hand-built trail must set `aria-current="page"` on its last `BreadcrumbsItem` itself.
- `value` is used as the React key. Two items with the same `value` collide.
