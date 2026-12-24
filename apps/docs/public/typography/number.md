# Number

> An animated number. When the value changes, the digits spin to the new number. It formats with `Intl.NumberFormat`, so currency, percent, compact notation and locales all work.

```tsx
import { Number } from "@uiid/design-system";

<Number value={1234} size={4} weight="bold" />;
```

`Number` is also exported from `@uiid/typography`. It is built on [`Text`](/typography/text.md) and [NumberFlow](https://number-flow.barvian.me/). Use it for metrics, prices, percentages and counters that update in place. To reveal text word by word, use [`Reveal`](/typography/reveal.md).

## Examples

### Basic

`value` is the number to show. Change it and the digits animate to the new value. Any `Text` prop styles the number: `size`, `weight`, `family`, `shade`, `color` and the spacing props all pass through.

```tsx
export const Basic = () => <Number value={1234} size={4} weight="bold" />;
```

### Currency

`format` takes `Intl.NumberFormat` options. `style: "currency"` with a `currency` code formats the value as money.

```tsx
export const Currency = () => (
  <Number
    value={199.99}
    format={{ style: "currency", currency: "USD" }}
    size={4}
    weight="semibold"
    color="green"
  />
);
```

### Percent

`style: "percent"` multiplies the value by 100 and adds the percent sign, so pass `0.244` for 24.4%.

```tsx
export const Percent = () => (
  <Number
    value={0.244}
    format={{ style: "percent", maximumFractionDigits: 1 }}
    size={4}
    weight="bold"
  />
);
```

### Compact notation

`notation: "compact"` shortens large numbers, such as 1.2M for 1,234,567.

```tsx
export const Compact = () => (
  <Number
    value={1_234_567}
    format={{ notation: "compact" }}
    size={4}
    family="mono"
  />
);
```

## Props

| Prop       | Type                                      | Default            | Description                                                                         |
| ---------- | ----------------------------------------- | ------------------ | ----------------------------------------------------------------------------------- |
| `value`    | `number`                                  | required           | The number to show. A numeric string also works.                                    |
| `format`   | `Intl.NumberFormatOptions`                | none               | How to format the value. `scientific` and `engineering` notation are not supported. |
| `locales`  | `Intl.LocalesArgument`                    | none               | The locale or locales to format for.                                                |
| `prefix`   | `string`                                  | none               | Text before the number.                                                             |
| `suffix`   | `string`                                  | none               | Text after the number.                                                              |
| `trend`    | `number \| ((oldValue, value) => number)` | follows the change | The direction the digits spin. Positive is up, negative is down.                    |
| `animated` | `boolean`                                 | `true`             | Set to `false` to change the number without animating.                              |
| `plugins`  | `Plugin[]`                                | none               | NumberFlow plugins.                                                                 |

Every other prop goes to [`Text`](/typography/text.md), except `children` and `render`, which Number does not take. See the [NumberFlow docs](https://number-flow.barvian.me/) for more on the props above.

## Accessibility

- **The number is read as one label.** NumberFlow exposes the formatted value to screen readers as a single label, not digit by digit.
- **The animation respects `prefers-reduced-motion`.** With reduced motion it shows the formatted number with no spin.

## Gotchas

- Number renders a `<number-flow-react>` custom element. The element is fixed, so there is no `render` prop.
- Number sets its line height to `1`. NumberFlow sizes each digit's box, and how far it spins, from the line height, so the line heights of `Text`'s size steps do not apply.
- The import is named `Number`, so it shadows JavaScript's global `Number` in that file. Rename it on import if you need both: `import { Number as AnimatedNumber } from "@uiid/design-system"`.
