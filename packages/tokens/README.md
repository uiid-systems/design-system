# @uiid/tokens

> Design tokens for UIID. Ships colour ramps, the semantic palette, spacing, typography, semantic and component tokens as CSS custom properties, the shared compositions and style-prop rules, plus the TypeScript types that describe the palette.

## What it ships

The token JSON in `src/json/` (`primitives/`, `semantic/`, `theme/` and `component/`) is the source of truth. `build-tokens.js` turns each `*.tokens.json` file into a matching `*.tokens.css` file under `src/css/`, every value in the `uiid.tokens` layer.

| Import                                     | What it is                                                                                                                             |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| `@uiid/tokens/globals.css`                 | The cascade layer order, the primitive, semantic, theme and tooltip tokens, the palette, compositions, style-prop rules and animations |
| `@uiid/tokens/compositions.css`            | The global `composes-*` classes that component CSS modules compose                                                                     |
| `@uiid/tokens/component/{name}.tokens.css` | One component's tokens, imported by that component's CSS module                                                                        |
| `@uiid/tokens`                             | The palette's TypeScript exports (below)                                                                                               |

A token whose `$value` is `initial` is unset on purpose: `--forms-focus-color`, `--popup-layer-popup-max-width` and `--popup-layer-item-muted-color`. The rule that reads it falls back to another value where it is used, such as `var(--forms-focus-color, var(--globals-outline-color))`. A `{reference}` would resolve once at `:root`, so an override of the referenced token further down the page would not reach it. `--forms-focus-color` reaches every form control: a colour needs 3:1 against what is behind the ring, and `transparent` hides it, so add another visible focus style.

`src/props.css` is generated from the style props in `@uiid/utils` by `pnpm generate:props`; never edit it by hand.

## The palette

The semantic palette contract — the nine `--palette-*` custom properties, which surface each is measured against, and why the classes are global rather than CSS Modules — is documented in the header of **`src/palette.css`**, next to the values it describes. Read that file; it is the source of truth and cannot drift from the values themselves.

Components never name a hue or a step. They apply `.palette-<hue>` and read the contract names, which is why a Button and a Card tinted the same colour cannot drift apart.

Eight hues: `red`, `orange`, `yellow`, `green`, `blue`, `indigo`, `purple`, `neutral`.

### Applying a hue to your own element

Components with a `color` prop apply the hue for you. For your own markup, put the hue class on the element and read the `--palette-*` names in your CSS. Both come from `@uiid/design-system`: the `paletteColorStyles` map from its root, and the classes from its `globals.css`.

```tsx
import {
  paletteColorStyles,
  Stack,
  type PaletteColor,
} from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";

import styles from "./callout.module.css";

type CalloutProps = { hue: PaletteColor; children: React.ReactNode };

export const Callout = ({ hue, children }: CalloutProps) => (
  <Stack className={cx(paletteColorStyles[hue], styles.callout)} p={4}>
    {children}
  </Stack>
);
```

```css
/* callout.module.css */
.callout {
  background-color: var(--palette-tint);
  color: var(--palette-on-tint);
  border: 1px solid var(--palette-tint-border);
}
```

The class names are global and stable, so `className="palette-green"` does the same thing as `paletteColorStyles.green`; the map adds type checking. The class only sets custom properties: it paints nothing until your CSS reads them, on that element or anything inside it. Each value carries a light and a dark colour, so it follows the active scheme with no extra CSS.

## Why the ramps are hand-authored

`src/json/primitives/colors.tokens.json` holds the eight ramps as plain hex, steps 50–950. They are **authored, not generated**, and each hue's `500` **is** its authored anchor — so a ramp contains the colour it is named after by construction.

Generation was abandoned rather than fixed, for two reasons worth not rediscovering:

- The old `generateColorScale` accepted a `baseL` and never used it, pinning every `500` to `L=0.58`. All seven hues then failed to contain their own anchor — `yellow #e8b700` generated as `#a17200`.
- The old converter clipped each channel independently, which shifts hue (`purple-50` read pink). The current ramps were produced once, offline, with **gamut mapping** instead: chroma is reduced until the colour fits sRGB while holding lightness and hue.

Each hue except `neutral` also has a `tint` and a `tint-border` beside its ramp, for light tinted surfaces. They are matched across hues in lightness and close in chroma, which the ramps' own light steps are not.

There is no colour maths in the ramps. Each hue's palette values are plain `var()` references to a primitive, picked per scheme with `light-dark()`, except `.palette-neutral`'s light `--palette-tint`, which is the literal `#ffffff`. The one derived value is `--palette-tint-hover`, a `color-mix()` of `--shade-foreground` into `--palette-tint`; the header of `src/palette.css` says why.

## Theming

Colors follow the system preference by default. Set `data-theme="light"` or `data-theme="dark"` on `<html>` to force a scheme for the whole page, or on any element to theme just that section; a themed section also repaints its own text and background.

Portalled overlays such as Dialog, Popover, Menu and Tooltip render at the end of `<body>`, outside any themed section, so they take the root scheme.

## Stacking order

Four `--globals-z-index-*` tokens set the page-level layers, lowest first:

| Token                        | Value | What it is for                                                                                                |
| ---------------------------- | ----- | ------------------------------------------------------------------------------------------------------------- |
| `--globals-z-index-sticky`   | `40`  | Pinned page chrome, such as a sticky header or a pinned footer: it stays above the page and below every popup |
| `--globals-z-index-backdrop` | `50`  | The backdrop behind an open overlay                                                                           |
| `--globals-z-index-popup`    | `51`  | Dialogs, drawers, popovers, tooltips, menus and the select and combobox popups                                |
| `--globals-z-index-toast`    | `60`  | Toasts, which show over an open dialog                                                                        |

### Backdrop

Every overlay that dims the page draws the same scrim, `composes-backdrop`: the backdrop colour at one of two covers.

| Token                               | Value                 | What it is for                                                                          |
| ----------------------------------- | --------------------- | --------------------------------------------------------------------------------------- |
| `--globals-backdrop-color`          | `--color-neutral-950` | The scrim's colour, in both themes                                                      |
| `--globals-backdrop-opacity`        | `0.5`                 | How much of it covers the page behind a Dialog, a Drawer or a modal Popover             |
| `--globals-backdrop-subtle-opacity` | `0.2`                 | The lighter cover behind a Popover, Select, Combobox, Autocomplete, Menu or ContextMenu |

A z-index only takes effect on a positioned element or a flex or grid item, so set the sticky token next to `position: sticky` or `position: fixed`:

```css
.page-header {
  position: sticky;
  inset-block-start: 0;
  z-index: var(--globals-z-index-sticky);
}
```

## TypeScript exports

`src/palette.ts` derives its types from the token JSON, so the union cannot drift from the ramps:

| Export                       | Purpose                                                    |
| ---------------------------- | ---------------------------------------------------------- |
| `PaletteColor`               | Union of the eight hue names                               |
| `PALETTE_HUES`               | The hue names as an array                                  |
| `paletteColorStyles`         | Map of hue to its `.palette-<hue>` class name              |
| `paletteClassName(hue, cls)` | The hue class plus a component's treatment class, or none  |
| `paletteVariantStyles(cls)`  | The same pairing for every hue, shaped for a `cva` variant |

An entry counts as a hue only if it has a `500` step, which is what keeps `white`/`black` and DTCG `$` metadata out of the union.
