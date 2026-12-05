# Tool

> The collapsible card for one tool call. The header names the tool and wears a colored state `Badge`; the panel shows the call's parameters and its result or error. It takes the part object the AI SDK's `useChat` hands over and renders the whole card from it, on the [`Collapsible`](../../../interactive/src/collapsible/README.md) parts.

Use Tool when you want to:

- Show each tool call in a transcript with its state at a glance: pending, running, awaiting approval, done, failed or skipped
- Let the reader open the call to see what the model asked for and what came back
- Render an SDK part as it is, without picking fields out of it first

## Usage

```tsx
import { Tool } from "@uiid/ai";

{
  message.parts.map((part, index) =>
    part.type.startsWith("tool-") || part.type === "dynamic-tool" ? (
      <Tool key={index} part={part} />
    ) : null,
  );
}
```

## Props

All `Collapsible` root props, which are Base UI's `open`, `defaultOpen`, `onOpenChange` and `disabled` plus the [`Stack`](../../../layout/src/stack/README.md) layout props, and:

| Prop       | Type         | Default | Description                                                 |
| ---------- | ------------ | ------- | ----------------------------------------------------------- |
| `part`     | `ToolPart`   | —       | The tool call. Both of the SDK's tool part types satisfy it |
| `children` | `ReactNode`  | —       | Replaces the default body when it renders something         |
| `labels`   | `ToolLabels` | —       | Text in place of the English status labels and headings     |

Defaults: `w="full"`, `ax="stretch"` and `b={1}`, so the card is a bordered `Stack` with the global radius whose panel spans it, and a wide input scrolls inside the card. Closed by default; pass `defaultOpen` to start it open. Renders `data-slot="tool"` and `data-state` set to the part's state on the root, `data-slot="tool-trigger"` and `data-slot="tool-status"` in the header, and `data-slot="tool-panel"`, `data-slot="tool-body"` (the padded stack that holds the default body or `children`, left out when there is nothing to show), `data-slot="tool-input"`, `data-slot="tool-output"` and `data-slot="tool-code"` inside. A long tool name wraps beside a badge that keeps its width, so the badge and chevron stay in view in a narrow card. The trigger's focus ring is inset, since the card clips at its radius. The card's radius is `--tool-radius`, the global radius by default; set it to change the card's corners. The trigger takes the card's inner radius, `--tool-radius` less `b`, with square bottom corners while the panel is mounted, so trigger and panel read as one surface through the close. The inner radius follows `b` only: side-specific border props such as `bt` or `bx` are not accounted for. A `disabled` card's trigger drops its hover fill and pointer. The panel spans the card whatever `ax` the root takes.

### ToolPart

| Field       | Type        | Description                                                             |
| ----------- | ----------- | ----------------------------------------------------------------------- |
| `type`      | `string`    | `tool-{name}` for a static tool or `dynamic-tool`                       |
| `toolName`  | `string?`   | The tool's name, on a dynamic part                                      |
| `title`     | `string?`   | A display title, when the provider sends one                            |
| `state`     | `ToolState` | One of the seven lifecycle states below                                 |
| `input`     | `unknown?`  | The parameters the model sent                                           |
| `output`    | `unknown?`  | The result. A string renders as itself, an element as itself, else JSON |
| `errorText` | `string?`   | The failure message, in the `output-error` state                        |

The header's name is `title`, else `toolName`, else `type` without its `tool-` prefix.

## States

| State                | Label             | Hue       |
| -------------------- | ----------------- | --------- |
| `input-streaming`    | Pending           | `neutral` |
| `input-available`    | Running           | `blue`    |
| `approval-requested` | Awaiting approval | `yellow`  |
| `approval-responded` | Responded         | `indigo`  |
| `output-available`   | Done              | `green`   |
| `output-error`       | Failed            | `red`     |
| `output-denied`      | Skipped           | `orange`  |

Pass `labels={{ status: { "output-available": "Fertig" } }}` to replace a state's label; any state left out keeps the English. `labels.parameters`, `labels.result` and `labels.error` replace the body's section headings the same way.

A state not in this table, such as one a newer AI SDK adds, shows as its own name on the neutral pending badge instead of failing to render.

The running state's icon spins. Under `prefers-reduced-motion` the icon stops spinning and the chevron turns without animating.

## Body

The panel is a `Stack` of two sections. "Parameters" pretty-prints `input` as JSON in a `pre`, and is left out when there is no input. "Result" shows `output`, or becomes "Error" and shows `errorText` in red, wrapped inside the card however long its URL or ID; with neither, there is no second section. A part with no input, output or error, such as an `input-streaming` part before its input arrives, renders no `tool-body` at all, so opening it shows no blank padding; the body appears once any of them arrives, and `children` always render it. The trigger still toggles the empty panel. An `output` that is a React element renders as itself, with no `pre` around it.

Code renders through [`Prose`](../../../typography/src/prose/README.md), the same way a fence in the reply does. A long line scrolls sideways in its `pre`, which takes focus so keyboard users can scroll it too. A BigInt prints as its digits in a string and a reference back to an ancestor as `"[Circular]"`, so one such field does not cost the rest of the value. A value JSON has no form for at all, such as a function, falls back to its `String` form, or to `[object Object]` when even that throws. The JSON is only built while the panel is open, and only again when `input` or `output` is a new value, so replace them rather than mutating them in place.

A product that wants syntax highlighting, or a chart, or anything else, passes `children` and the default body steps aside. Children whose value holds nothing to render (`null`, `undefined`, a boolean, `""`, or a list or fragment of these) leave the default body in place, so a condition that is false shows the parameters rather than an empty panel:

```tsx
<Tool part={part}>
  {part.state === "output-available" && <WeatherCard {...part.output} />}
</Tool>
```

A component that renders `null` still replaces the body. Tool can't see what a component renders, so make the condition decide whether it is passed, not what it returns.

## Notes

- `part` is one prop rather than a spread because an SDK part carries `toolCallId`, `approval`, metadata and more that have no place on a `div`.
- `Tool` holds no state of its own. The open state is the Collapsible's, and everything else is read from `part` on each render, so a part that moves from `input-streaming` to `output-available` updates in place.
- There is no approve or deny button row. The SDK's `addToolApprovalResponse` is a product decision; render your own controls as `children` in the `approval-requested` state.
