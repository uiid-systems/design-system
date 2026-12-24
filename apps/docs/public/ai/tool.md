# Tool

> The collapsible card for one tool call. The header names the tool and shows its state in a colored badge, and the panel shows the call's parameters and its result or error.

```tsx
import { Tool } from "@uiid/design-system";

<Tool part={part} />;
```

`Tool` is also exported from `@uiid/ai`. It takes the part object the AI SDK's `useChat` hands over and renders the whole card from it, on the [`Collapsible`](/interactive/collapsible.md) parts. Put it inside a [`Message`](/ai/message.md), next to a [`Reasoning`](/ai/reasoning.md) block and the reply.

## Examples

### Basic

One finished call. The card is closed by default. Press the header to see what the model asked for and what came back.

```tsx
export const Basic = ({ part = SEARCH, ...props }: Partial<ToolProps>) => (
  <Tool part={part} {...props} />
);
```

### Every state

The badge shows the part's `state` at a glance: pending, running, awaiting approval, responded, done, failed or skipped. Each state has its own label, icon and hue.

```tsx
export const States = () => (
  <Stack gap={3} w="full">
    {Object.values(PARTS).map((part) => (
      <Tool key={part.state} part={part} />
    ))}
  </Stack>
);
```

### Lifecycle

`Tool` reads everything from `part` on each render, so a part that moves from `input-streaming` to `output-available` updates in place. `defaultOpen` starts the card open.

```tsx
export const Lifecycle = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setTimeout(
      () => setStep((n) => (n + 1) % LIFECYCLE.length),
      step === LIFECYCLE.length - 1 ? 4000 : 1500,
    );
    return () => clearTimeout(id);
  }, [step]);

  return <Tool part={PARTS[LIFECYCLE[step]]} defaultOpen />;
};
```

### In a message

Reasoning, the tool call, then the reply, in the order the model produced them, inside one `Message`.

```tsx
export const InMessage = () => (
  <Message from="assistant">
    <Reasoning duration={2}>
      {"The question needs live data, so a search comes before the answer."}
    </Reasoning>
    <Tool part={SEARCH} />
    <MessageContent>
      <MessageResponse>
        {
          "It is **21 °C** and clear in Lisbon, with a light wind from the northwest."
        }
      </MessageResponse>
    </MessageContent>
  </Message>
);

const LONG: ToolPart = {
  type: "tool-fetch_customer_subscription_invoice_history_by_account_identifier",
  state: "output-error",
  input: {
    url: "https://api.example.com/v2/accounts/acct_1Qk3vR2eZvKYlo2C8xYz7AbC/invoices?expand=lines&limit=100",
  },
  errorText:
    "GET https://api.example.com/v2/accounts/acct_1Qk3vR2eZvKYlo2C8xYz7AbC/invoices returned 429",
};
```

### Long content

In a narrow card, a long tool name wraps beside a badge that keeps its width, so the badge and chevron stay in view. A long error wraps inside the card, and a long line of code scrolls sideways.

```tsx
export const LongContent = () => (
  <Stack w={320}>
    <Tool part={LONG} defaultOpen />
  </Stack>
);
```

## Props

| Prop          | Type         | Default  | Description                                                     |
| ------------- | ------------ | -------- | --------------------------------------------------------------- |
| `part`        | `ToolPart`   | required | The tool call. Both of the AI SDK's tool part types satisfy it. |
| `labels`      | `ToolLabels` | English  | Text in place of the status labels and the section headings.    |
| `children`    | `ReactNode`  | none     | Replaces the default body when it holds something to render.    |
| `defaultOpen` | `boolean`    | `false`  | Starts the card open.                                           |

Every other prop goes to the `Collapsible` root, which takes Base UI's `open`, `onOpenChange` and `disabled` and the [`Stack`](/layout/stack.md) layout props. The layout defaults are `w="full"`, `ax="stretch"` and `b={1}`, so the card is a bordered `Stack` whose panel spans it.

### ToolPart

| Field       | Type        | Description                                                              |
| ----------- | ----------- | ------------------------------------------------------------------------ |
| `type`      | `string`    | `tool-{name}` for a static tool, or `dynamic-tool`.                      |
| `toolName`  | `string?`   | The tool's name, on a dynamic part.                                      |
| `title`     | `string?`   | A display title, when the provider sends one.                            |
| `state`     | `ToolState` | One of the seven lifecycle states below.                                 |
| `input`     | `unknown?`  | The parameters the model sent.                                           |
| `output`    | `unknown?`  | The result. A string renders as itself, an element as itself, else JSON. |
| `errorText` | `string?`   | The failure message, in the `output-error` state.                        |

The header's name is `title`, else `toolName`, else `type` without its `tool-` prefix.

### ToolLabels

| Field        | Type                                    | Default        | Description                                                 |
| ------------ | --------------------------------------- | -------------- | ----------------------------------------------------------- |
| `status`     | `Partial<Record<ToolState, ReactNode>>` | English        | The badge's text, per state.                                |
| `parameters` | `ReactNode`                             | `"Parameters"` | The input section's heading.                                |
| `result`     | `ReactNode`                             | `"Result"`     | The output section's heading.                               |
| `error`      | `ReactNode`                             | `"Error"`      | The output section's heading when the part has `errorText`. |

Pass `labels={{ status: { "output-available": "Fertig" } }}` to replace one state's label. Any state left out keeps the English.

## With a chat SDK

Pass an SDK part as it is, without picking fields out of it first.

```tsx
{
  message.parts.map((part, index) =>
    part.type.startsWith("tool-") || part.type === "dynamic-tool" ? (
      <Tool key={index} part={part} />
    ) : null,
  );
}
```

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

The running state's icon spins. A state not in this table, such as one a newer AI SDK adds, shows as its own name on the neutral pending badge instead of failing to render.

## Body

The panel is a `Stack` of two sections.

- **Parameters** pretty-prints `input` as JSON in a `pre`. It is left out when there is no input.
- **Result** shows `output`. A string renders as itself and anything else as JSON. An `output` that is a React element renders as itself, with no `pre` around it.
- **Error** replaces Result when the part has `errorText`, and shows it in red.
- **With no output and no error,** there is no second section.
- **With no input, output or error,** such as an `input-streaming` part before its input arrives, there is no body at all, so opening the card shows no blank padding. The trigger still toggles the empty panel, and the body appears once any of the three arrives.

Code renders through [`Prose`](/typography/prose.md), the same way a fence in the reply does.

Some values have no JSON form:

- A BigInt prints as its digits in a string.
- A reference back to an ancestor prints as `"[Circular]"`, so one such field does not cost the rest of the value.
- A value JSON has no form for at all, such as a function, falls back to its `String` form, or to `[object Object]` when even that throws.

## Custom body

For syntax highlighting, a chart, or anything else, pass `children` and the default body steps aside. `children` always render a body, even when the part has nothing to show.

```tsx
<Tool part={part}>
  {part.state === "output-available" && <WeatherCard {...part.output} />}
</Tool>
```

Children that hold nothing to render leave the default body in place: `null`, `undefined`, a boolean, `""`, or a list or fragment of these. So a condition that is false shows the parameters, not an empty panel.

There is no approve or deny button row. What to do with the SDK's `addToolApprovalResponse` is a product decision, so render your own controls as `children` in the `approval-requested` state.

## Styling

- **Radius.** The card's radius is `--tool-radius`, the global radius by default. Set it to change the card's corners.
- **Trigger.** The trigger takes the card's inner radius, `--tool-radius` less `b`, with square bottom corners while the panel is mounted, so trigger and panel read as one surface through the close.
- **Panel.** The panel spans the card whatever `ax` the root takes, so a wide input scrolls inside the card.
- **Disabled.** A `disabled` card's trigger drops its hover fill and pointer.
- **Slots.** The root renders `data-slot="tool"` and `data-state` set to the part's state. The header has `data-slot="tool-trigger"` and `tool-status`. Inside are `tool-panel`, `tool-body` (the padded stack that holds the default body or `children`), `tool-input`, `tool-output` and `tool-code`.

## Accessibility

- **A long line of code can be scrolled from the keyboard.** It scrolls sideways in its `pre`, which takes focus.
- **The trigger's focus ring is inset,** since the card clips at its radius.
- **Motion stops under `prefers-reduced-motion`.** The running icon stops spinning and the chevron turns without animating.

## Gotchas

- `part` is one prop, not a spread, because an SDK part carries `toolCallId`, `approval`, metadata and more that have no place on a `div`.
- `Tool` holds no state of its own. The open state is the Collapsible's, and everything else is read from `part` on each render.
- The JSON is only built while the panel is open, and only again when `input` or `output` is a new value. Replace them, don't mutate them in place.
- A component that renders `null` still replaces the body. Tool can't see what a component renders, so make the condition decide whether it is passed, not what it returns.
- The trigger's inner radius follows `b` only. Side-specific border props such as `bt` or `bx` are not accounted for.
- `tool-body` is left out of the DOM when there is nothing to show.
