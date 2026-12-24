# ConditionalRender

> Wraps its children in an element when a condition is true, and renders the children alone when it is false.

```tsx
import { ConditionalRender } from "@uiid/design-system";

<ConditionalRender condition={!!href} render={<a href={href} />}>
  Read more
</ConditionalRender>;
```

`ConditionalRender` is also exported from `@uiid/layout`. It replaces the `{cond ? <Wrapper>{kids}</Wrapper> : kids}` pattern, so you write the children once. To choose between two wrappers instead of wrapping or not, use [`SwitchRender`](/layout/switch-render.md).

## Examples

### Condition is true

When `condition` is true, the children render inside the `render` element. The element keeps its own props.

```tsx
export const Wrapped = () => (
  <ConditionalRender condition={true} render={<Box b={1} p={2} />}>
    Wrapped in a bordered Box because condition is true
  </ConditionalRender>
);
```

### Condition is false

When `condition` is false, the children render alone with no wrapper.

```tsx
export const Unwrapped = () => (
  <ConditionalRender condition={false} render={<Box b={1} p={2} />}>
    Rendered as plain text because condition is false
  </ConditionalRender>
);
```

### A link only when there is an href

Derive the condition from your data to wrap text in a link only when an `href` is provided. The same pattern adds an analytics, tracking or theming wrapper only in certain environments.

```tsx
export const ConditionalLink = ({ href = "#" }: { href?: string }) => (
  <ConditionalRender condition={!!href} render={<a href={href} />}>
    element renders as a link because an href ({href}) is present
  </ConditionalRender>
);
```

## Props

| Prop        | Type           | Default  | Description                                          |
| ----------- | -------------- | -------- | ---------------------------------------------------- |
| `condition` | `boolean`      | required | When true, the children are wrapped in `render`.     |
| `render`    | `ReactElement` | required | The wrapper element used when the condition is true. |
| `children`  | `ReactNode`    | none     | The content, rendered with or without the wrapper.   |

ConditionalRender takes no other props. Put props for the wrapper on the `render` element.

## Gotchas

- If you pass no children, a true condition renders the `render` element with its own children. A false condition renders nothing.
