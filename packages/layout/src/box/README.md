# Box

> Foundational layout primitive — a polymorphic div with prop-based layout, spacing, sizing, and border control.

Most teams should reach for [`Stack`](../stack/README.md) or [`Group`](../group/README.md) instead. Box is what they're built on.

Use Box directly when:

- You need full flex control without an opinion about direction
- You need to render as a non-div semantic element (`<section>`, `<form>`, etc.) via the `render` prop
- You're composing a new layout primitive

`ref` takes a ref to whatever element `render` produces, such as a `RefObject<HTMLElement>` with `render={<nav />}`. To use a state setter as the ref, type the state as `HTMLElement | null`.

## Style props

Spacing (`gap`, `p*`, `m*`), sizing (`w`, `h`, `min*`, `max*`), border (`b*`), alignment (`ax`, `ay`, `direction`) and `flex` props render as `data-ui-*` attributes resolved by `@uiid/tokens` CSS, so load `@uiid/tokens/globals.css` (or `@uiid/design-system/globals.css`). Your own unlayered CSS overrides them from a class.

Toggles `evenly`, `wrap` and `grow` are booleans. To fill the container width, use `w="full"`.

The sizing props take a number of pixels or a keyword, and `w` and `h` also take `null`, which writes no size at all: pass it to release a component's default `w` or `h` (`undefined` keeps the default). `"full"` fills the container: `100%`, then `-webkit-fill-available` (plus `-moz-available` on width) where the browser supports it. `"screen"` is the small viewport, `100svw` or `100svh`: the height with mobile browser chrome showing, so it never sits under a toolbar or resizes as the page scrolls. `100svw` counts the vertical scrollbar, so on a page that scrolls vertically `w="screen"` overflows sideways. For a border, use `b={1}`; for rounded corners or a fixed aspect ratio, use a class.

`grow` takes the leftover space in its flex parent (`flex: 1`) and zeroes its minimum size, so it can shrink below its content and a scrolling child scrolls inside it. It needs a parent with a bounded size along its axis; fill the space under a fixed header with it rather than `calc(100dvh - …)`. It overrides a `flex` prop on the same Box.

`flex` sizes the Box against its siblings: a number is a grow ratio from a zero basis, so `flex={2}` takes twice the space of a `flex={1}` sibling; `"auto"` sizes from content and flexes; `"none"` sizes from content and does not flex. A child that names its own `flex` keeps it inside an `evenly` parent.
