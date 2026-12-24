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

[`Stack`](/layout/stack.md) is a column and [`Group`](/layout/group.md) is a row. Use them for layout, so you write no flex or grid CSS of your own. Both are built on [`Box`](/layout/box.md).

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

Interactive components wrap a [Base UI](https://base-ui.com/react/overview/quick-start) primitive and keep its API. A prop this site does not list is passed through to the primitive, so Base UI's own docs apply to it. Style a component's state through the `data-*` attributes Base UI sets, such as `data-open` and `data-disabled`.

## Components

| Group       | Components                                                                                                                                                                                                                                                                                                                                                                                                                |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Layout      | [Box](/layout/box.md), [Stack](/layout/stack.md), [Group](/layout/group.md), [Layer](/layout/layer.md), [Separator](/layout/separator.md)                                                                                                                                                                                                                                                                                 |
| Typography  | [Text](/typography/text.md), [Prose](/typography/prose.md), [Number](/typography/number.md), [Reveal](/typography/reveal.md), [Shimmer](/typography/shimmer.md)                                                                                                                                                                                                                                                           |
| Buttons     | [Button](/buttons/button.md), [ToggleButton](/buttons/toggle-button.md)                                                                                                                                                                                                                                                                                                                                                   |
| Forms       | [Input](/forms/input.md), [Textarea](/forms/textarea.md), [Select](/forms/select.md), [Combobox](/forms/combobox.md), [Autocomplete](/forms/autocomplete.md), [Checkbox](/forms/checkbox.md), [RadioGroup](/forms/radio-group.md), [Switch](/forms/switch.md), [Slider](/forms/slider.md), [NumberField](/forms/number-field.md), [ToggleGroup](/forms/toggle-group.md), [Field](/forms/field.md), [Form](/forms/form.md) |
| Cards       | [Card](/cards/card.md), [CollapsibleCard](/cards/collapsible-card.md)                                                                                                                                                                                                                                                                                                                                                     |
| Data        | [List](/lists/list.md), [Table](/tables/table.md)                                                                                                                                                                                                                                                                                                                                                                         |
| Indicators  | [Avatar](/indicators/avatar.md), [Badge](/indicators/badge.md), [Kbd](/indicators/kbd.md), [Progress](/indicators/progress.md), [Status](/indicators/status.md)                                                                                                                                                                                                                                                           |
| Navigation  | [Accordion](/navigation/accordion.md), [Breadcrumbs](/navigation/breadcrumbs.md), [Menu](/navigation/menu.md), [ContextMenu](/navigation/context-menu.md), [Pagination](/navigation/pagination.md), [Tabs](/navigation/tabs.md)                                                                                                                                                                                           |
| Overlays    | [Dialog](/overlays/dialog.md), [Drawer](/overlays/drawer.md), [Popover](/overlays/popover.md), [Tooltip](/overlays/tooltip.md), [Toast](/overlays/toast.md)                                                                                                                                                                                                                                                               |
| Interactive | [Collapsible](/interactive/collapsible.md), [Resizable](/interactive/resizable.md), [Sortable](/interactive/sortable.md)                                                                                                                                                                                                                                                                                                  |
| Code        | [CodeBlock](/code/code-block.md), [CodeEditor](/code/code-editor.md), [CodeInline](/code/code-inline.md), [CodePreview](/code/code-preview.md), [Markdown](/markdown/markdown.md)                                                                                                                                                                                                                                         |
| AI          | [Conversation](/ai/conversation.md), [Message](/ai/message.md), [PromptInput](/ai/prompt-input.md), [Reasoning](/ai/reasoning.md), [Suggestion](/ai/suggestion.md), [Tool](/ai/tool.md)                                                                                                                                                                                                                                   |

## Install one package

`@uiid/design-system` re-exports every package and tree-shakes, so it is the right choice for most apps. Each group is also published on its own, as `@uiid/buttons`, `@uiid/forms`, `@uiid/layout` and so on, with its stylesheet at `@uiid/{name}/globals.css`. Each component's page names the package it comes from.

## Docs for AI agents

Every page of these docs is also served as plain markdown. Add `.md` to a page's URL, such as `/buttons/button.md`, to get its text with each example's source in place of the live example.

- [`/llms.txt`](/llms.txt) lists every page with a one-line summary.
- [`/llms-full.txt`](/llms-full.txt) is every page in one file.

Point a coding agent at `/llms.txt` and it can find the page for the component it is about to use.
