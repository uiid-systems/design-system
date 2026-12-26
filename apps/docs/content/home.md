# UIID

> A React component library built on [Base UI](https://base-ui.com/). It gives you accessible components, layout primitives and design tokens, styled with plain CSS and no utility-class framework.

## Install

UIID needs React 19. `@base-ui/react`, `react` and `react-dom` are peer dependencies, so install them alongside the package.

```bash
pnpm add @uiid/design-system @base-ui/react react react-dom
```

Import the stylesheet once, at your app's root. It carries the design tokens and every component's styles. Components render unstyled without it.

```tsx
import "@uiid/design-system/globals.css";
```

## Your first screen

Every component comes from the same import.

```tsx
import { Button, Group, Stack, Text } from "@uiid/design-system";

export default function App() {
  return (
    <Stack gap={4}>
      <Text render={<h1 />} size={1}>
        Would you like to proceed?
      </Text>
      <Group gap={2}>
        <Button variant="subtle">Cancel</Button>
        <Button>Save changes</Button>
      </Group>
    </Stack>
  );
}
```

## How it fits together

A few ideas apply to every component. Learn them once and the rest of the docs read faster.

### Lay out with Stack and Group

[`Stack`](../../../packages/layout/src/stack/README.md) is a column and [`Group`](../../../packages/layout/src/group/README.md) is a row. Use them for layout, so you write no flex or grid CSS of your own. Both are built on [`Box`](../../../packages/layout/src/box/README.md).

`ax` and `ay` align children on the horizontal and vertical axis, in both components, so you never have to remember which one is `justify-content`.

```tsx
<Group gap={2} ay="center">
  <Avatar initials="AL" />
  <Stack gap={1}>
    <Text weight="semibold">Ada Lovelace</Text>
    <Text emphasis="muted">Mathematician</Text>
  </Stack>
</Group>
```

### Space and size with props

Spacing and sizing are props, not classes. Spacing props count in units of `0.25rem`, so `gap={4}` and `p={4}` are `1rem`. Sizing props take a number of pixels, or `"full"`.

```tsx
<Stack gap={4} p={6} maxw={480} w="full">
  …
</Stack>
```

The layout components take all of these. Other components take the ones that make sense for them, such as `w` on a Button. Each component's page lists what it takes.

### Change the element with `render`

Most components take a `render` prop that swaps the element they render, and keeps their styles and behavior. That is how a heading, a link or a router link gets a component's look.

```tsx
<Text render={<h2 />} size={3}>
  Billing
</Text>

<Button render={<a href="/billing" />}>Go to billing</Button>
```

### Color comes from one prop

Components that have a colored version take a `color` prop with a palette hue: `red`, `orange`, `yellow`, `green`, `blue`, `indigo`, `purple` or `neutral`. One hue sets the background, text, border and hover color together, so you never pair colors by hand.

```tsx
<Button color="red">Delete</Button>
<Badge color="green">Active</Badge>
```

### Light and dark

The tokens follow the reader's system setting by default. To force a theme, set `data-theme="light"` or `data-theme="dark"` on the root element, or on any element to theme just that part of the page.

```tsx
<html data-theme="dark">
```

### Icons

Icons are [Lucide](https://lucide.dev/icons) icons. They are not in the main import, so using a component never pulls in the icon set. Import each icon from its own path, named after the icon.

```tsx
import { GlobeIcon } from "@uiid/design-system/icons/globe";

<Button>
  <GlobeIcon />
  Travel the world
</Button>;
```

An icon inside a Button or a form control sizes itself to match.

### Built on Base UI

Most interactive components wrap a [Base UI](https://base-ui.com/react/overview/quick-start) primitive and keep its API. A prop this site does not list reaches the primitive, either directly or through the slot props the component's page names, such as `RootProps`, so Base UI's own docs apply to it. A few wrap another library, such as Sortable and Resizable, and their pages say which. Style a component's state through the `data-*` attributes Base UI sets, such as `data-open` and `data-disabled`.

## Components

| Group       | Components                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Layout      | [Box](../../../packages/layout/src/box/README.md), [Stack](../../../packages/layout/src/stack/README.md), [Group](../../../packages/layout/src/group/README.md), [Layer](../../../packages/layout/src/layer/README.md), [Separator](../../../packages/layout/src/separator/README.md), [ConditionalRender](../../../packages/layout/src/conditional-render/README.md), [SwitchRender](../../../packages/layout/src/switch-render/README.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Typography  | [Text](../../../packages/typography/src/text/README.md), [Prose](../../../packages/typography/src/prose/README.md), [Number](../../../packages/typography/src/number/README.md), [Reveal](../../../packages/typography/src/reveal/README.md), [Shimmer](../../../packages/typography/src/shimmer/README.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Buttons     | [Button](../../../packages/buttons/src/button/README.md), [ToggleButton](../../../packages/buttons/src/toggle-button/README.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Forms       | [Input](../../../packages/forms/src/input/README.md), [MaskInput](../../../packages/forms/src/mask-input/README.md), [Textarea](../../../packages/forms/src/textarea/README.md), [Select](../../../packages/forms/src/select/README.md), [Combobox](../../../packages/forms/src/combobox/README.md), [Autocomplete](../../../packages/forms/src/autocomplete/README.md), [Checkbox](../../../packages/forms/src/checkbox/README.md), [CheckboxGroup](../../../packages/forms/src/checkbox-group/README.md), [Radio](../../../packages/forms/src/radio/README.md), [RadioGroup](../../../packages/forms/src/radio-group/README.md), [Switch](../../../packages/forms/src/switch/README.md), [Slider](../../../packages/forms/src/slider/README.md), [NumberField](../../../packages/forms/src/number-field/README.md), [ToggleGroup](../../../packages/forms/src/toggle-group/README.md), [Field](../../../packages/forms/src/field/README.md), [Form](../../../packages/forms/src/form/README.md) |
| Cards       | [Card](../../../packages/cards/src/card/README.md), [CollapsibleCard](../../../packages/cards/src/collapsible-card/README.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Data        | [List](../../../packages/lists/src/list/README.md), [Table](../../../packages/tables/src/table/README.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Indicators  | [Avatar](../../../packages/indicators/src/avatar/README.md), [Badge](../../../packages/indicators/src/badge/README.md), [Kbd](../../../packages/indicators/src/kbd/README.md), [Progress](../../../packages/indicators/src/progress/README.md), [Status](../../../packages/indicators/src/status/README.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Navigation  | [Accordion](../../../packages/navigation/src/accordion/README.md), [Breadcrumbs](../../../packages/navigation/src/breadcrumbs/README.md), [Menu](../../../packages/navigation/src/menu/README.md), [ContextMenu](../../../packages/navigation/src/context-menu/README.md), [Pagination](../../../packages/navigation/src/pagination/README.md), [Tabs](../../../packages/navigation/src/tabs/README.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Overlays    | [Dialog](../../../packages/overlays/src/dialog/README.md), [Drawer](../../../packages/overlays/src/drawer/README.md), [Popover](../../../packages/overlays/src/popover/README.md), [Tooltip](../../../packages/overlays/src/tooltip/README.md), [Toast](../../../packages/overlays/src/toast/README.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Interactive | [Collapsible](../../../packages/interactive/src/collapsible/README.md), [Resizable](../../../packages/interactive/src/resizable/README.md), [Sortable](../../../packages/interactive/src/sortable/README.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Code        | [CodeBlock](../../../packages/code/src/code-block/README.md), [CodeEditor](../../../packages/code/src/code-editor/README.md), [CodeInline](../../../packages/code/src/code-inline/README.md), [CodePreview](../../../packages/code/src/code-preview/README.md), [Markdown](../../../packages/markdown/src/markdown/README.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| AI          | [Conversation](../../../packages/ai/src/conversation/README.md), [Message](../../../packages/ai/src/message/README.md), [PromptInput](../../../packages/ai/src/prompt-input/README.md), [Reasoning](../../../packages/ai/src/reasoning/README.md), [Suggestion](../../../packages/ai/src/suggestion/README.md), [Tool](../../../packages/ai/src/tool/README.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

## Install one package

`@uiid/design-system` re-exports every package and tree-shakes, so it is the right choice for most apps. Each group is also published on its own, as `@uiid/buttons`, `@uiid/forms`, `@uiid/layout` and so on, with its stylesheet at `@uiid/{name}/globals.css`. Each component's page names the package it comes from.

A package's stylesheet holds only its own components' styles. The design tokens they read are in `@uiid/tokens/globals.css`, so import that first. A package that renders another package's components needs that sheet too: `@uiid/buttons` uses `@uiid/layout` and `@uiid/typography`. Install every package whose sheet you import. An app cannot import from a package that is only a dependency of one it installed.

```bash
pnpm add @uiid/buttons @uiid/layout @uiid/typography @uiid/tokens @base-ui/react react react-dom
```

```tsx
import "@uiid/tokens/globals.css";
import "@uiid/layout/globals.css";
import "@uiid/typography/globals.css";
import "@uiid/buttons/globals.css";
```

## Docs for AI agents

Every component page of these docs is also served as plain markdown. Add `.md` to its URL, such as `/buttons/button.md`, to get its text with each example's source in place of the live example. This guide is at `/getting-started.md`.

- [`/llms.txt`](/llms.txt) lists every page with a one-line summary.
- [`/llms-full.txt`](/llms-full.txt) is every page in one file.

Point a coding agent at `/llms.txt` and it can find the page for the component it is about to use.
