import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { describe, it, expect, expectTypeOf, vi } from "vitest";

import { Form } from "../form/form";
import { Combobox } from "./combobox";
import { CustomRows, LazyItems } from "./combobox.examples";
import type {
  ComboboxEmptyProps,
  ComboboxInputGroupProps,
  ComboboxInputProps,
  ComboboxItemProps,
  ComboboxPopupProps,
  ComboboxProps,
  ComboboxRootProps,
  ComboboxStatusProps,
} from "./combobox.types";
import {
  ComboboxChip,
  ComboboxChips,
  ComboboxClear,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxPopup,
  ComboboxPortal,
  ComboboxPositioner,
  ComboboxRoot,
  ComboboxStatus,
  ComboboxTrigger,
  ComboboxValue,
} from "./subcomponents";

import inputStyles from "../input/input.module.css";
import inputGroupStyles from "../shared/input-group/input-group.module.css";
import popupLayerStyles from "../shared/popup-layer/popup-layer.module.css";
import comboboxStyles from "./combobox.module.css";

describe("Combobox", () => {
  const defaultItems = ["apple", "banana", "cherry", "date", "elderberry"];

  it("renders a combobox input", () => {
    render(<Combobox items={defaultItems} />);
    expect(screen.getByRole("combobox")).toBeInTheDocument();
  });

  it("renders with data-slot attribute on input", () => {
    render(<Combobox items={defaultItems} />);
    expect(screen.getByRole("combobox")).toHaveAttribute(
      "data-slot",
      "combobox-input",
    );
  });

  it("renders with placeholder", () => {
    render(<Combobox items={defaultItems} placeholder="Search fruits..." />);
    expect(screen.getByPlaceholderText("Search fruits...")).toBeInTheDocument();
  });

  it("opens dropdown when input is focused and arrow down pressed", async () => {
    const user = userEvent.setup();
    render(<Combobox items={defaultItems} />);

    const input = screen.getByRole("combobox");
    await user.click(input);
    await user.keyboard("{ArrowDown}");

    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  it("fills the list and its rows with w", async () => {
    const user = userEvent.setup();
    render(<Combobox items={defaultItems} />);

    await user.click(screen.getByRole("combobox"));
    await user.keyboard("{ArrowDown}");

    const list = screen.getByRole("listbox");
    expect(list).toHaveAttribute("data-ui-w", "full");
    const row = screen.getByRole("option", { name: /apple/i });
    expect(row).toHaveAttribute("data-ui-w", "full");
  });

  it("displays all items when opened", async () => {
    const user = userEvent.setup();
    render(<Combobox items={defaultItems} />);

    const input = screen.getByRole("combobox");
    await user.click(input);
    await user.keyboard("{ArrowDown}");

    expect(screen.getByRole("option", { name: /apple/i })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: /banana/i })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: /cherry/i })).toBeInTheDocument();
  });

  it("filters items when typing", async () => {
    const user = userEvent.setup();
    render(<Combobox items={defaultItems} />);

    const input = screen.getByRole("combobox");
    await user.type(input, "ap");

    expect(screen.getByRole("option", { name: /apple/i })).toBeInTheDocument();
    expect(
      screen.queryByRole("option", { name: /banana/i }),
    ).not.toBeInTheDocument();
  });

  it("selects item when clicked", async () => {
    const user = userEvent.setup();
    render(<Combobox items={defaultItems} />);

    const input = screen.getByRole("combobox");
    await user.click(input);
    await user.keyboard("{ArrowDown}");
    await user.click(screen.getByRole("option", { name: /banana/i }));

    expect(input).toHaveValue("banana");
  });

  it("selects item with Enter key", async () => {
    const user = userEvent.setup();
    render(<Combobox items={defaultItems} />);

    const input = screen.getByRole("combobox");
    await user.type(input, "ban"); // Filter to banana
    await user.keyboard("{ArrowDown}"); // Highlight first match
    await user.keyboard("{Enter}");

    expect(input).toHaveValue("banana");
  });

  it("supports controlled value via RootProps", async () => {
    const handleChange = vi.fn();

    const ControlledCombobox = () => {
      const [value, setValue] = useState<string | null>(null);
      return (
        <Combobox
          items={defaultItems}
          RootProps={{
            value,
            onValueChange: (v) => {
              setValue(v);
              handleChange(v);
            },
          }}
        />
      );
    };

    const user = userEvent.setup();
    render(<ControlledCombobox />);

    const input = screen.getByRole("combobox");
    await user.click(input);
    await user.keyboard("{ArrowDown}");
    await user.click(screen.getByRole("option", { name: /banana/i }));

    expect(handleChange).toHaveBeenCalledWith("banana");
  });

  it("shows empty state when no matches", async () => {
    const user = userEvent.setup();
    render(<Combobox items={defaultItems} />);

    const input = screen.getByRole("combobox");
    await user.type(input, "xyz");

    expect(screen.getByText("No results found.")).toBeInTheDocument();
  });

  it("closes dropdown on Escape", async () => {
    const user = userEvent.setup();
    render(<Combobox items={defaultItems} />);

    const input = screen.getByRole("combobox");
    await user.click(input);
    await user.keyboard("{ArrowDown}");

    expect(screen.getByRole("listbox")).toBeInTheDocument();

    await user.keyboard("{Escape}");

    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });
});

describe("Combobox render target", () => {
  const items = ["apple", "banana", "cherry"];

  it("keeps the combobox role on the input when a label is passed", () => {
    render(<Combobox items={items} label="Fruit" />);
    const input = screen.getByRole("combobox");
    expect(input.tagName).toBe("INPUT");
  });

  it("associates the label with the input itself", () => {
    render(<Combobox items={items} label="Fruit" />);
    expect(screen.getByLabelText("Fruit")).toBe(screen.getByRole("combobox"));
  });

  it("puts aria-expanded on the input, not the field wrapper", () => {
    render(<Combobox items={items} label="Fruit" />);
    expect(screen.getByRole("combobox")).toHaveAttribute("aria-expanded");
  });

  it("still targets the input when a description is passed", () => {
    render(<Combobox items={items} description="Pick one" />);
    expect(screen.getByRole("combobox").tagName).toBe("INPUT");
  });
});

describe("Combobox FieldProps routing", () => {
  const items = ["apple", "banana", "cherry"];

  it("routes FieldProps to the field root instead of the DOM", () => {
    const { container } = render(
      <Combobox
        items={items}
        label="Fruit"
        InputProps={{ FieldProps: { className: "custom-field" } }}
      />,
    );
    expect(container.querySelector("[data-slot='field-root']")).toHaveClass(
      "custom-field",
    );
  });
});

describe("Combobox name forwarding", () => {
  const items = ["apple", "banana", "cherry"];

  it("surfaces a Form error keyed to the name", () => {
    const { container } = render(
      <Form errors={{ fruit: "Pick a fruit" }}>
        <Combobox name="fruit" label="Fruit" items={items} />
      </Form>,
    );
    expect(
      container.querySelector("[data-slot='field-error']"),
    ).toHaveTextContent("Pick a fruit");
  });

  it("still reaches the root, so the value submits under the name", async () => {
    const user = userEvent.setup();
    const submitted = vi.fn();

    render(
      <form
        onSubmit={(event) => {
          event.preventDefault();
          submitted(new FormData(event.currentTarget).getAll("fruit"));
        }}
      >
        <Combobox name="fruit" label="Fruit" items={items} />
        <button type="submit">Submit</button>
      </form>,
    );

    const input = screen.getByRole("combobox");
    await user.click(input);
    await user.keyboard("{ArrowDown}");
    await user.click(screen.getByRole("option", { name: /banana/i }));
    await user.click(screen.getByRole("button", { name: "Submit" }));

    // Exactly one entry: the root submits the value, and the visible input is
    // not a second, separately named control.
    expect(submitted).toHaveBeenCalledWith(["banana"]);
  });

  /* The cast stands in for untyped code, which the slot type cannot stop. */
  it("lets the top-level name win over one in InputProps", () => {
    const { container } = render(
      <Form errors={{ fruit: "Pick a fruit", produce: "Wrong field" }}>
        <Combobox
          name="fruit"
          label="Fruit"
          items={items}
          InputProps={{ name: "produce" } as ComboboxInputProps}
        />
      </Form>,
    );
    expect(
      container.querySelector("[data-slot='field-error']"),
    ).toHaveTextContent("Pick a fruit");
  });
});

describe("Combobox size variant", () => {
  const items = ["apple", "banana"];

  /* Clear and Trigger always occupy the input's trailing slot, so the wrapper
     is always present and always the element that carries the tier — the inner
     input takes its metrics from it rather than from a tier class of its own. */
  it.each(["xsmall", "small", "medium", "large"] as const)(
    "paints the %s control tier on the input wrapper",
    (size) => {
      const { container } = render(<Combobox items={items} size={size} />);
      const wrapper = container.querySelector("[data-slot='input-wrapper']");
      expect(wrapper?.className).toContain(`size-${size}`);
    },
  );

  it("falls back to the medium tier, matching Input", () => {
    const { container } = render(<Combobox items={items} />);
    const wrapper = container.querySelector("[data-slot='input-wrapper']");
    expect(wrapper?.className).toContain("size-medium");
  });

  it.each(["xsmall", "small", "medium", "large"] as const)(
    "carries the %s tier onto the input group, which sizes the actions",
    (size) => {
      const { container } = render(<Combobox items={items} size={size} />);
      const group = container.querySelector(
        "[data-slot='combobox-input-group']",
      );
      expect(group?.className).toContain(`size-${size}`);
    },
  );

  /* Base UI anchors the popup to the group, so the group must hold the
     control row alone: wrapping the Field put the label, description and
     error inside the anchor and the group's press handler. */
  it("wraps the control row only, leaving the label and description outside", () => {
    render(<Combobox items={items} label="Fruit" description="Pick one" />);
    const group = document.querySelector("[data-slot='combobox-input-group']");
    expect(group).toContainElement(
      document.querySelector<HTMLElement>("[data-slot='input-wrapper']"),
    );
    expect(group).not.toContainElement(screen.getByText("Fruit"));
    expect(group).not.toContainElement(screen.getByText("Pick one"));
  });

  /* The group stands where the full-width wrapper stood, so in a flex row
     like `ComboboxChips` it must still span the row, or the input and the
     popup shrink to the input's intrinsic width. */
  it("spans the row it sits in", () => {
    render(<Combobox items={items} />);
    expect(
      document.querySelector("[data-slot='combobox-input-group']"),
    ).toHaveAttribute("data-ui-w", "full");
  });

  /* Both props reach the one group the Input part renders, so neither may
     drop the other: the top-level value wins a conflict, keys only one of
     them sets are kept, and classes join. */
  it("merges InputGroupProps with the InputGroupProps nested in InputProps", () => {
    render(
      <Combobox
        items={items}
        InputGroupProps={{ className: "outer", id: "outer-id", dir: "rtl" }}
        InputProps={{
          InputGroupProps: {
            className: "inner",
            id: "inner-id",
            title: "kept",
          },
        }}
      />,
    );
    const group = document.querySelector("[data-slot='combobox-input-group']");
    expect(group).toHaveClass("outer", "inner");
    expect(group).toHaveAttribute("id", "outer-id");
    expect(group).toHaveAttribute("title", "kept");
    expect(group).toHaveAttribute("dir", "rtl");
  });

  it("keeps the nested InputGroupProps value when the top-level one is undefined", () => {
    render(
      <Combobox
        items={items}
        InputGroupProps={{ id: undefined }}
        InputProps={{ InputGroupProps: { id: "inner-id" } }}
      />,
    );
    const group = document.querySelector("[data-slot='combobox-input-group']");
    expect(group).toHaveAttribute("id", "inner-id");
  });

  /* `ComboboxInput` renders its own group, so composing it straight into
     `ComboboxChips`, as the Multiple example does, must not add a second. */
  it("renders a single group in a chips composition", () => {
    render(
      <ComboboxRoot multiple items={items}>
        <ComboboxChips>
          <ComboboxValue>
            {(selected: string[]) =>
              selected.map((item) => (
                <ComboboxChip key={item}>{item}</ComboboxChip>
              ))
            }
          </ComboboxValue>
          <ComboboxInput placeholder="Add fruit" />
        </ComboboxChips>
      </ComboboxRoot>,
    );
    expect(screen.getAllByRole("group")).toHaveLength(1);
    expect(screen.getByRole("group")).toContainElement(
      screen.getByRole("combobox"),
    );
  });

  it("forwards InputGroupProps passed to ComboboxInput", () => {
    render(
      <ComboboxRoot items={items}>
        <ComboboxInput InputGroupProps={{ className: "mine", id: "row" }} />
      </ComboboxRoot>,
    );
    const group = document.querySelector("[data-slot='combobox-input-group']");
    expect(group).toHaveClass("mine");
    expect(group).toHaveAttribute("id", "row");
  });

  /* The part sizes its group from its own `size`, so the group cannot be a
     different tier from the input inside it. The casts stand in for untyped
     code, which the slot type cannot stop. */
  it("lets the part's size win over one in InputGroupProps", () => {
    render(
      <ComboboxRoot items={items}>
        <ComboboxInput
          size="small"
          InputGroupProps={{ size: "large" } as ComboboxInputGroupProps}
        />
      </ComboboxRoot>,
    );
    const group = document.querySelector("[data-slot='combobox-input-group']");
    expect(group?.className).toContain("size-small");
    expect(group?.className).not.toContain("size-large");
  });

  it("lets the monolith's size win over one in InputGroupProps", () => {
    render(
      <Combobox
        items={items}
        size="small"
        InputGroupProps={{ size: "large" } as ComboboxInputGroupProps}
      />,
    );
    const group = document.querySelector("[data-slot='combobox-input-group']");
    expect(group?.className).toContain("size-small");
    expect(group?.className).not.toContain("size-large");
  });

  it("keeps a size in InputGroupProps when the part sets none", () => {
    render(
      <ComboboxRoot items={items}>
        <ComboboxInput
          InputGroupProps={{ size: "large" } as ComboboxInputGroupProps}
        />
      </ComboboxRoot>,
    );
    const group = document.querySelector("[data-slot='combobox-input-group']");
    expect(group?.className).toContain("size-large");
  });

  /* Type-level only: `pnpm typecheck` fails if a directive goes unused. */
  it("rejects InputGroupProps the input owns", () => {
    // @ts-expect-error -- `size` is set on Combobox itself
    void (<Combobox InputGroupProps={{ size: "small" }} />);
    // @ts-expect-error -- `w` is set on Combobox itself
    void (<Combobox InputGroupProps={{ w: null }} />);
    // @ts-expect-error -- the input part renders the group's row itself
    void (<Combobox InputGroupProps={{ children: "Other" }} />);
    // @ts-expect-error -- `size` is set on ComboboxInput itself
    void (<ComboboxInput InputGroupProps={{ size: "small" }} />);
    // @ts-expect-error -- `w` is set on ComboboxInput itself
    void (<ComboboxInput InputGroupProps={{ w: null }} />);
    // @ts-expect-error -- ComboboxInput renders the group's row itself
    void (<ComboboxInput InputGroupProps={{ children: "Other" }} />);
  });

  it("leaves the inline error outside the group", () => {
    render(
      <Form errors={{ fruit: "Pick a fruit" }}>
        <Combobox name="fruit" label="Fruit" items={items} />
      </Form>,
    );
    const group = document.querySelector("[data-slot='combobox-input-group']");
    const error = document.querySelector<HTMLElement>(
      "[data-slot='field-error']",
    );
    expect(error).toHaveTextContent("Pick a fruit");
    expect(group).not.toContainElement(error);
  });

  it("keeps the tier on the wrapper when a caller slot is present too", () => {
    const { container } = render(
      <Combobox items={items} size="large" before="$" />,
    );
    const wrapper = container.querySelector("[data-slot='input-wrapper']");
    expect(wrapper?.className).toContain("size-large");
  });
});

describe("Combobox actions", () => {
  const items = ["apple", "banana"];

  it("renders the actions inside the input's trailing slot", () => {
    const { container } = render(<Combobox items={items} />);
    const slot = container.querySelector("[data-slot='input-after']");
    expect(
      slot?.querySelector("[data-slot='combobox-actions']"),
    ).not.toBeNull();
    expect(
      slot?.querySelector("[data-slot='combobox-trigger']"),
    ).not.toBeNull();
  });

  it("leads the actions row with whatever the caller passed as `after`", () => {
    const { container } = render(<Combobox items={items} after="kg" />);
    const actions = container.querySelector("[data-slot='combobox-actions']");
    expect(actions).toHaveTextContent("kg");
  });

  it("keeps the trigger's own accessible name rather than the field label", () => {
    render(<Combobox items={items} label="Fruit" />);
    expect(screen.getByLabelText("Fruit")).toBe(screen.getByRole("combobox"));
    expect(
      screen.getByRole("button", { name: "Toggle dropdown" }),
    ).toBeInTheDocument();
  });
});

describe("Combobox color", () => {
  const items = ["apple", "banana"];

  /* The monolith always renders an `after`, so the wrapper wears the surface
     and the hue; the inner input inherits its text colour. */
  it("tints the wrapper, not the inner input", () => {
    const { container } = render(<Combobox items={items} color="blue" />);

    const wrapper = container.querySelector("[data-slot='input-wrapper']");

    expect(wrapper).toHaveClass("palette-blue");
    expect(wrapper?.className).toMatch(/composes-field-surface-color/);
    expect(screen.getByRole("combobox").className).not.toMatch(
      /composes-field-surface-color/,
    );
  });

  it("leaves the input on the plain surface with no color", () => {
    render(<Combobox items={items} />);
    expect(screen.getByRole("combobox").className).not.toMatch(
      /composes-field-surface-color/,
    );
  });

  /* The popup is portalled out of the input's subtree, so no class on the
     input can reach it — the hue has to arrive as a prop. */
  it("tints the popup with the same hue", async () => {
    const user = userEvent.setup();
    render(<Combobox items={items} color="blue" />);

    await user.click(screen.getByRole("combobox"));

    expect(document.querySelector("[data-slot='combobox-popup']")).toHaveClass(
      "palette-blue",
    );
  });

  /* Card is always a palette hue; an unset `color` must land on its default. */
  it("leaves the popup on Card's neutral hue with no color", async () => {
    const user = userEvent.setup();
    render(<Combobox items={items} />);

    await user.click(screen.getByRole("combobox"));

    expect(document.querySelector("[data-slot='combobox-popup']")).toHaveClass(
      "palette-neutral",
    );
  });
});

describe("Combobox DOM attributes reach the input", () => {
  const defaultItems = ["apple", "banana", "cherry"];

  it("names the input from a top-level aria-label", () => {
    render(<Combobox items={defaultItems} aria-label="Fruit" />);
    expect(screen.getByRole("combobox")).toHaveAccessibleName("Fruit");
  });

  it("puts a data-* hook on the input", () => {
    render(<Combobox items={defaultItems} data-testid="fruit" />);
    expect(screen.getByTestId("fruit")).toHaveAttribute(
      "data-slot",
      "combobox-input",
    );
  });

  it("lets a top-level attribute win over the same key in InputProps", () => {
    render(
      <Combobox
        items={defaultItems}
        aria-label="Outer"
        InputProps={{ "aria-label": "Inner" }}
      />,
    );
    expect(screen.getByRole("combobox")).toHaveAccessibleName("Outer");
  });

  it("still names the input from InputProps when the top level leaves it unset", () => {
    render(
      <Combobox items={defaultItems} InputProps={{ "aria-label": "Inner" }} />,
    );
    expect(screen.getByRole("combobox")).toHaveAccessibleName("Inner");
  });

  /* A forwarding wrapper passes an unset attribute as `undefined`. */
  it("keeps the InputProps name when the top-level attribute is undefined", () => {
    render(
      <Combobox
        items={defaultItems}
        aria-label={undefined}
        InputProps={{ "aria-label": "Inner" }}
      />,
    );
    expect(screen.getByRole("combobox")).toHaveAccessibleName("Inner");
  });
});

describe("Combobox layout props", () => {
  const items = ["apple", "banana"];

  /*
   * Base UI merges the render element's own props over the part's, so a
   * default written as a literal on the `Card` or `Group` would beat these.
   */
  it("forwards layout props from PopupProps to the popup Card", async () => {
    const user = userEvent.setup();
    render(<Combobox items={items} PopupProps={{ gap: 2 }} />);

    await user.click(screen.getByRole("combobox"));

    expect(
      document.querySelector<HTMLElement>("[data-slot='combobox-popup']"),
    ).toHaveAttribute("data-ui-gap", "2");
  });

  const renderChips = (props?: React.ComponentProps<typeof ComboboxChips>) =>
    render(
      <ComboboxRoot multiple items={items} defaultValue={["apple"]}>
        <ComboboxChips {...props}>
          <ComboboxValue>
            {(selected: string[]) =>
              selected.map((item) => (
                <ComboboxChip key={item}>{item}</ComboboxChip>
              ))
            }
          </ComboboxValue>
          <ComboboxInput />
        </ComboboxChips>
      </ComboboxRoot>,
    );

  const chips = () =>
    document.querySelector<HTMLElement>("[data-slot='combobox-chips']");

  it("keeps the chips' own spacing by default", () => {
    renderChips();
    expect(chips()).toHaveAttribute("data-ui-gap", "1");
    expect(chips()).toHaveAttribute("data-ui-ay", "center");
  });

  it("forwards layout props to the chips Group", () => {
    renderChips({ gap: 3, ay: "start" });
    expect(chips()).toHaveAttribute("data-ui-gap", "3");
    expect(chips()).toHaveAttribute("data-ui-ay", "start");
  });
});

/*
 * A part's `className` is a string, merged with its own module class. Its
 * state is styled through the `data-*` attributes Base UI sets. The popup
 * layer and input group are shared with Autocomplete, so they are covered here
 * once. Parts the monolith renders without a props object are reached by
 * composing the subcomponents.
 */
describe("Combobox className", () => {
  const items = ["apple", "banana"];

  it("merges a caller's className on the input with its own class and marks its state", async () => {
    const user = userEvent.setup();
    render(
      <Combobox
        items={items}
        InputProps={{
          className: "caller",
        }}
      />,
    );

    const input = document.querySelector("[data-slot='combobox-input']");
    expect(input).toHaveClass("caller", inputStyles["input-inner"]);
    expect(input).not.toHaveAttribute("data-popup-open");

    await user.click(screen.getByRole("combobox"));
    expect(input).toHaveClass("caller", inputStyles["input-inner"]);
    expect(input).toHaveAttribute("data-popup-open");
  });

  it("merges a caller's className on the input group with its own class and marks its state", async () => {
    const user = userEvent.setup();
    render(
      <Combobox
        items={items}
        InputGroupProps={{
          className: "caller",
        }}
      />,
    );

    const group = document.querySelector("[data-slot='combobox-input-group']");
    expect(group).toHaveClass("caller", inputGroupStyles["input-group-root"]);
    expect(group).not.toHaveAttribute("data-popup-open");

    await user.click(screen.getByRole("combobox"));
    expect(group).toHaveClass("caller", inputGroupStyles["input-group-root"]);
    expect(group).toHaveAttribute("data-popup-open");
  });

  it("merges a caller's className on the trigger with its own class and marks its state", async () => {
    const user = userEvent.setup();
    render(
      <ComboboxRoot items={items}>
        <ComboboxInput />
        <ComboboxTrigger className="caller" />
      </ComboboxRoot>,
    );

    const trigger = document.querySelector<HTMLElement>(
      "[data-slot='combobox-trigger']",
    );
    expect(trigger).toHaveClass(
      "caller",
      inputGroupStyles["input-group-action"],
    );
    expect(trigger).not.toHaveAttribute("data-popup-open");

    await user.click(trigger!);
    expect(trigger).toHaveClass(
      "caller",
      inputGroupStyles["input-group-action"],
    );
    expect(trigger).toHaveAttribute("data-popup-open");
  });

  it("merges a caller's className on the clear button with its own class and marks its state", () => {
    // `keepMounted` keeps the button in the DOM with no value, so the
    // attribute's absence there is observable.
    render(
      <>
        <ComboboxRoot items={items} defaultValue="banana">
          <ComboboxInput />
          <ComboboxClear keepMounted className="caller" />
        </ComboboxRoot>
        <ComboboxRoot items={items}>
          <ComboboxInput />
          <ComboboxClear keepMounted className="caller" />
        </ComboboxRoot>
      </>,
    );

    const [withValue, empty] = document.querySelectorAll(
      "[data-slot='combobox-clear']",
    );
    expect(withValue).toHaveClass(
      "caller",
      inputGroupStyles["input-group-action"],
    );
    expect(withValue).toHaveAttribute("data-visible");
    expect(empty).toHaveClass("caller", inputGroupStyles["input-group-action"]);
    expect(empty).not.toHaveAttribute("data-visible");
  });

  it("merges a caller's className on the positioner with its own class and marks its state", async () => {
    const user = userEvent.setup();
    render(
      <Combobox
        items={items}
        PositionerProps={{
          className: "caller",
        }}
      />,
    );

    await user.click(screen.getByRole("combobox"));

    const positioner = document.querySelector(
      "[data-slot='combobox-positioner']",
    );
    expect(positioner).toHaveClass(
      "caller",
      popupLayerStyles["popup-layer-positioner"],
    );
    expect(positioner).toHaveAttribute("data-open");
  });

  it("merges a caller's className on the popup with its own class and marks its state", async () => {
    const user = userEvent.setup();
    render(
      <Combobox
        items={items}
        PopupProps={{
          className: "caller",
        }}
      />,
    );

    await user.click(screen.getByRole("combobox"));

    const popup = document.querySelector("[data-slot='combobox-popup']");
    expect(popup).toHaveClass("caller", popupLayerStyles["popup-layer-popup"]);
    expect(popup).toHaveAttribute("data-open");
  });

  it("merges a caller's className on an item with its own class and marks its state", async () => {
    const user = userEvent.setup();
    render(
      <ComboboxRoot items={["banana"]} defaultValue="banana">
        <ComboboxInput />
        <ComboboxPortal>
          <ComboboxPositioner>
            <ComboboxPopup>
              <ComboboxList>
                {(item: string) => (
                  <ComboboxItem key={item} value={item} className="caller" />
                )}
              </ComboboxList>
            </ComboboxPopup>
          </ComboboxPositioner>
        </ComboboxPortal>
      </ComboboxRoot>,
    );

    await user.click(screen.getByRole("combobox"));

    const item = document.querySelector("[data-slot='combobox-item']");
    expect(item).toHaveClass("caller", popupLayerStyles["popup-layer-item"]);
    expect(item).toHaveAttribute("data-selected");
  });

  it("merges a caller's className on the empty state with its own class", async () => {
    const user = userEvent.setup();
    render(
      <ComboboxRoot items={items}>
        <ComboboxInput />
        <ComboboxPortal>
          <ComboboxPositioner>
            <ComboboxPopup>
              <ComboboxEmpty className="caller" />
            </ComboboxPopup>
          </ComboboxPositioner>
        </ComboboxPortal>
      </ComboboxRoot>,
    );

    await user.click(screen.getByRole("combobox"));

    const empty = document.querySelector("[data-slot='combobox-empty']");
    expect(empty).toHaveClass("caller", popupLayerStyles["popup-layer-empty"]);
  });
});

/* Field reads `disabled` off its root, not the control, so the label and
   description only dim when the input hands it up. */
describe("Combobox hands disabled to Field", () => {
  const items = ["apple", "banana"];

  it("makes caller slot content inert while disabled", () => {
    const { container } = render(
      <Combobox
        items={items}
        before="$"
        after={<button type="button">Go</button>}
        disabled
      />,
    );
    expect(
      container.querySelector("[data-slot='input-before']"),
    ).toHaveAttribute("inert");
    expect(
      container.querySelector("[data-slot='input-after']"),
    ).toHaveAttribute("inert");
  });

  it("leaves slot content interactive while enabled", () => {
    const { container } = render(
      <Combobox
        items={items}
        before="$"
        after={<button type="button">Go</button>}
      />,
    );
    expect(
      container.querySelector("[data-slot='input-before']"),
    ).not.toHaveAttribute("inert");
  });

  it("disables the trigger and clear buttons", () => {
    render(<Combobox items={items} defaultValue="apple" disabled />);
    expect(
      screen.getByRole("button", { name: "Toggle dropdown", hidden: true }),
    ).toBeDisabled();
    expect(
      screen.getByRole("button", { name: "Clear selection", hidden: true }),
    ).toBeDisabled();
  });

  it("leaves a disabled combobox out of form submission", () => {
    const { container } = render(
      <form>
        <Combobox items={items} name="fruit" defaultValue="apple" disabled />
      </form>,
    );
    const form = container.querySelector("form") as HTMLFormElement;
    expect(new FormData(form).getAll("fruit")).toEqual([]);
  });

  it("submits an enabled combobox's value", () => {
    const { container } = render(
      <form>
        <Combobox items={items} name="fruit" defaultValue="apple" />
      </form>,
    );
    const form = container.querySelector("form") as HTMLFormElement;
    expect(new FormData(form).getAll("fruit")).toEqual(["apple"]);
  });

  it("dims the label and description with a disabled combobox", () => {
    render(
      <Combobox items={items} label="Fruit" description="Pick one" disabled />,
    );
    expect(screen.getByText("Fruit")).toHaveAttribute("data-disabled");
    expect(screen.getByText("Pick one")).toHaveAttribute("data-disabled");
    expect(screen.getByRole("combobox")).toBeDisabled();
  });

  it("dims the label of a composed disabled ComboboxInput", () => {
    render(
      <ComboboxRoot items={items}>
        <ComboboxInput label="Fruit" disabled />
      </ComboboxRoot>,
    );
    expect(screen.getByText("Fruit")).toHaveAttribute("data-disabled");
    expect(screen.getByRole("combobox")).toBeDisabled();
  });

  it("leaves the label and description undimmed while enabled", () => {
    render(<Combobox items={items} label="Fruit" description="Pick one" />);
    expect(screen.getByText("Fruit")).not.toHaveAttribute("data-disabled");
    expect(screen.getByText("Pick one")).not.toHaveAttribute("data-disabled");
  });
});

/* Field paints the label's marker, Root marks the submitted control. `required`
   has to reach both, and the monolith used to hand it to Root alone. */
describe("Combobox required reaches the label and the control", () => {
  const items = ["apple", "banana"];

  it("renders the label's required marker", () => {
    const { container } = render(
      <Combobox items={items} label="Fruit" required />,
    );

    expect(
      container.querySelector("[data-slot='field-label'][data-required]"),
    ).not.toBeNull();
    expect(container.querySelector("[data-slot='field-root']")).toHaveAttribute(
      "data-required",
    );
  });

  it("still marks the submitted control required", () => {
    const { container } = render(
      <Combobox items={items} label="Fruit" name="fruit" required />,
    );

    expect(container.querySelector("input[name='fruit']")).toHaveAttribute(
      "required",
    );
    expect(screen.getByRole("combobox")).toHaveAttribute(
      "aria-required",
      "true",
    );
  });

  /* The text input holds the filter query, not the value. Root marks the
     hidden input that carries the value, and that stays the only natively
     required one. */
  it("keeps native required off the text input", () => {
    render(<Combobox items={items} label="Fruit" required />);

    expect(screen.getByRole("combobox")).not.toHaveAttribute("required");
  });

  it("renders no marker when not required", () => {
    const { container } = render(<Combobox items={items} label="Fruit" />);

    expect(
      container.querySelector("[data-slot='field-label'][data-required]"),
    ).toBeNull();
  });

  /* The marker rides the part's `FieldProps`, so it has to merge with the
     caller's rather than replace them. The label marker is the half that
     guards the part's spread order: the part leaves its own `required` unset,
     which must not erase the one Combobox sends. */
  it("keeps the caller's other FieldProps beside the marker", () => {
    const { container } = render(
      <Combobox
        items={items}
        label="Fruit"
        required
        InputProps={{ FieldProps: { className: "custom-field" } }}
      />,
    );
    const root = container.querySelector("[data-slot='field-root']");

    expect(root).toHaveClass("custom-field");
    expect(root).toHaveAttribute("data-required");
    expect(
      container.querySelector("[data-slot='field-label'][data-required]"),
    ).not.toBeNull();
    expect(screen.getByRole("combobox")).toHaveAttribute(
      "aria-required",
      "true",
    );
  });

  /* `InputProps.required` is the text input's own native attribute. The
     marker follows Combobox's `required`, as the control's state does. */
  it("keeps the marker when InputProps turns the input's required off", () => {
    const { container } = render(
      <Combobox
        items={items}
        label="Fruit"
        required
        InputProps={{ required: false }}
      />,
    );

    expect(
      container.querySelector("[data-slot='field-label'][data-required]"),
    ).not.toBeNull();
    expect(screen.getByRole("combobox")).toHaveAttribute(
      "aria-required",
      "true",
    );
  });

  /* The native attribute makes browsers and assistive tech treat the input as
     required, so the label is marked even though Combobox's own is false. */
  it("marks the label when InputProps makes the input required over a false top level", () => {
    const { container } = render(
      <Combobox
        items={items}
        label="Fruit"
        required={false}
        InputProps={{ required: true }}
      />,
    );

    expect(
      container.querySelector("[data-slot='field-label'][data-required]"),
    ).not.toBeNull();
    expect(screen.getByRole("combobox")).toHaveAttribute("required");
  });

  it("marks the label from InputProps when Combobox leaves required unset", () => {
    const { container } = render(
      <Combobox items={items} label="Fruit" InputProps={{ required: true }} />,
    );

    expect(
      container.querySelector("[data-slot='field-label'][data-required]"),
    ).not.toBeNull();
    expect(screen.getByRole("combobox")).toHaveAttribute("required");
  });

  /* Top-level props win over RootProps, so the control and the marker agree. */
  it("lets the top-level required win over RootProps.required", () => {
    const { container } = render(
      <Combobox
        items={items}
        label="Fruit"
        name="fruit"
        required
        RootProps={{ required: false }}
      />,
    );

    expect(container.querySelector("input[name='fruit']")).toHaveAttribute(
      "required",
    );
    expect(screen.getByRole("combobox")).toHaveAttribute(
      "aria-required",
      "true",
    );
    expect(
      container.querySelector("[data-slot='field-label'][data-required]"),
    ).not.toBeNull();
  });

  it("marks the label from a composed ComboboxInput", () => {
    const { container } = render(
      <ComboboxRoot items={items}>
        <ComboboxInput label="Fruit" required />
      </ComboboxRoot>,
    );

    expect(
      container.querySelector("[data-slot='field-label'][data-required]"),
    ).not.toBeNull();
    expect(screen.getByRole("combobox")).toHaveAttribute("required");
  });
});

/* Base UI types Root by `Value` and `Multiple`; the monolith must carry both
   through rather than pinning them to `string` and `false`. */
describe("Combobox generics", () => {
  type User = { id: number; name: string };
  const users: User[] = [
    { id: 1, name: "Ada Lovelace" },
    { id: 2, name: "Grace Hopper" },
  ];

  it("renders an object value's label from itemToStringLabel", async () => {
    const user = userEvent.setup();
    render(
      <Combobox
        items={users}
        itemToStringLabel={(item) => item.name}
        itemToStringValue={(item) => String(item.id)}
      />,
    );

    await user.click(screen.getByRole("combobox"));
    await user.keyboard("{ArrowDown}");

    expect(
      screen.getByRole("option", { name: "Ada Lovelace" }),
    ).toBeInTheDocument();
    expect(screen.queryByText("[object Object]")).not.toBeInTheDocument();
  });

  it("renders a { value, label } item's label without itemToStringLabel", async () => {
    const user = userEvent.setup();
    render(
      <Combobox
        items={[
          { value: "ada", label: "Ada Lovelace" },
          { value: "grace", label: "Grace Hopper" },
        ]}
      />,
    );

    await user.click(screen.getByRole("combobox"));
    await user.keyboard("{ArrowDown}");

    expect(
      screen.getByRole("option", { name: "Grace Hopper" }),
    ).toBeInTheDocument();
    expect(screen.queryByText("[object Object]")).not.toBeInTheDocument();
  });

  it("selects an object value", async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();
    render(
      <Combobox
        items={users}
        itemToStringLabel={(item) => item.name}
        onValueChange={onValueChange}
      />,
    );

    await user.click(screen.getByRole("combobox"));
    await user.keyboard("{ArrowDown}");
    await user.click(screen.getByRole("option", { name: "Grace Hopper" }));

    expect(onValueChange).toHaveBeenCalledWith(users[1], expect.anything());
    expect(screen.getByRole("combobox")).toHaveValue("Grace Hopper");
  });

  it("labels a composed ComboboxItem from its label prop", async () => {
    const user = userEvent.setup();
    render(
      <ComboboxRoot items={users}>
        <ComboboxInput />
        <ComboboxPortal>
          <ComboboxPositioner>
            <ComboboxPopup>
              <ComboboxList>
                {(item: User) => (
                  <ComboboxItem key={item.id} value={item} label={item.name} />
                )}
              </ComboboxList>
            </ComboboxPopup>
          </ComboboxPositioner>
        </ComboboxPortal>
      </ComboboxRoot>,
    );

    await user.click(screen.getByRole("combobox"));
    await user.keyboard("{ArrowDown}");

    expect(
      screen.getByRole("option", { name: "Ada Lovelace" }),
    ).toBeInTheDocument();
  });

  it("takes an array value in Multiple mode", async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();
    render(
      <Combobox
        multiple
        items={["apple", "banana"]}
        defaultValue={["apple"]}
        onValueChange={onValueChange}
      />,
    );

    await user.click(screen.getByRole("combobox"));
    await user.keyboard("{ArrowDown}");
    await user.click(screen.getByRole("option", { name: /banana/i }));

    expect(onValueChange).toHaveBeenCalledWith(
      ["apple", "banana"],
      expect.anything(),
    );
  });

  it("types items, value and Multiple by the combobox's generics", () => {
    expectTypeOf<ComboboxProps<User>["items"]>().toEqualTypeOf<
      readonly User[] | undefined
    >();
    expectTypeOf<ComboboxProps["items"]>().toEqualTypeOf<
      readonly string[] | undefined
    >();
    // Base UI 1.9 accepts a readonly array for a multiple value (#5710).
    expectTypeOf<ComboboxProps<User, true>["value"]>().toEqualTypeOf<
      readonly User[] | null | undefined
    >();
    expectTypeOf<ComboboxProps<User>["value"]>().toEqualTypeOf<
      User | null | undefined
    >();
    expectTypeOf<ComboboxItemProps<User>["value"]>().toEqualTypeOf<
      User | undefined
    >();
    expectTypeOf<ComboboxItemProps["value"]>().toEqualTypeOf<
      string | undefined
    >();

    // @ts-expect-error a string is not a `Combobox<User>` item
    const wrong: ComboboxProps<User>["items"] = ["Ada"];
    void wrong;

    // The monolith infers `Value` from `items`, so `itemToStringLabel` is
    // typed by the record.
    void (<Combobox items={users} itemToStringLabel={(item) => item.name} />);
    void (
      <Combobox
        items={users}
        // @ts-expect-error `Value` is `User`, which has no `title`
        itemToStringLabel={(item) => item.title}
      />
    );
    void (
      <Combobox
        multiple
        items={users}
        onValueChange={(value) => {
          expectTypeOf(value).toEqualTypeOf<User[]>();
        }}
      />
    );
  });
});

/* Matches Select: `variant` and `w` shape the control surface. The
   control spans its row unless told otherwise, as it always has. */
describe("Combobox variant and w", () => {
  const items = ["apple", "banana", "cherry"];
  const field = () =>
    screen.getByRole("combobox").closest("[data-slot='field-root']");
  const group = () =>
    document.querySelector("[data-slot='combobox-input-group']");
  const wrapper = () => document.querySelector("[data-slot='input-wrapper']");

  it("spans its row by default", () => {
    render(<Combobox items={items} after="kg" />);
    expect(field()).toHaveAttribute("data-ui-w", "full");
    expect(group()).toHaveAttribute("data-ui-w", "full");
    expect(wrapper()).toHaveAttribute("data-ui-w", "full");
  });

  it("sizes to its content with w={null}", () => {
    render(<Combobox items={items} after="kg" w={null} />);
    expect(field()).not.toHaveAttribute("data-ui-w");
    expect(group()).not.toHaveAttribute("data-ui-w");
    expect(wrapper()).not.toHaveAttribute("data-ui-w");
    expect(screen.getByRole("combobox")).not.toHaveAttribute("data-ui-w");
  });

  it("paints the ghost variant on the slotted wrapper", () => {
    render(<Combobox items={items} after="kg" variant="ghost" />);
    expect(wrapper()).toHaveClass(inputStyles["variant-ghost"]);
  });

  it("fills a bare input part itself by default", () => {
    render(
      <ComboboxRoot items={items}>
        <ComboboxInput />
      </ComboboxRoot>,
    );
    expect(screen.getByRole("combobox")).toHaveAttribute("data-ui-w", "full");
    expect(wrapper()).not.toHaveAttribute("data-ui-w");
  });

  it("paints the ghost variant on a bare input part", () => {
    render(
      <ComboboxRoot items={items}>
        <ComboboxInput variant="ghost" w={null} />
      </ComboboxRoot>,
    );
    const input = screen.getByRole("combobox");
    expect(input).toHaveClass(inputStyles["variant-ghost"]);
    expect(input).not.toHaveAttribute("data-ui-w");
  });
});

describe("Combobox RootProps precedence", () => {
  const items = ["apple", "banana"];
  const submit = (container: HTMLElement, name: string) =>
    new FormData(container.querySelector("form") as HTMLFormElement).getAll(
      name,
    );

  it("lets a top-level prop win over the same key in RootProps", () => {
    const { container } = render(
      <form>
        <Combobox
          items={items}
          name="top"
          defaultValue="apple"
          RootProps={{ name: "slot" }}
        />
      </form>,
    );
    expect(submit(container, "top")).toContain("apple");
    expect(submit(container, "slot")).toEqual([]);
  });

  it("still applies a RootProps key the top level leaves unset", () => {
    const { container } = render(
      <form>
        <Combobox
          items={items}
          RootProps={{ name: "slot", defaultValue: "apple" }}
        />
      </form>,
    );
    expect(submit(container, "slot")).toContain("apple");
  });

  it("marks the label from RootProps.required", () => {
    const { container } = render(
      <Combobox items={items} label="Fruit" RootProps={{ required: true }} />,
    );
    expect(
      container.querySelector("[data-slot='field-label'][data-required]"),
    ).not.toBeNull();
  });

  it("surfaces a Form error keyed to RootProps.name", () => {
    const { container } = render(
      <Form errors={{ fruit: "Pick a fruit" }}>
        <Combobox items={items} label="Fruit" RootProps={{ name: "fruit" }} />
      </Form>,
    );
    expect(
      container.querySelector("[data-slot='field-error']"),
    ).toHaveTextContent("Pick a fruit");
  });
});

/*
 * Each slot leaves out the keys Combobox sets on that part itself. The casts
 * in the precedence tests stand in for untyped code, which the slot type
 * cannot stop: the top-level value still wins at runtime.
 */
describe("Combobox InputProps", () => {
  const items = ["apple", "banana"];

  it("reaches the input", () => {
    render(
      <Combobox
        items={items}
        InputProps={{ id: "fruit", "aria-describedby": "hint" }}
      />,
    );
    const input = screen.getByRole("combobox");
    expect(input).toHaveAttribute("data-slot", "combobox-input");
    expect(input).toHaveAttribute("id", "fruit");
    expect(input).toHaveAttribute("aria-describedby", "hint");
  });

  it("forwards a ref to the input", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Combobox items={items} InputProps={{ ref }} />);
    expect(ref.current).toBe(screen.getByRole("combobox"));
  });

  it("lets top-level values win over the same keys in the slot", () => {
    render(
      <Combobox
        items={items}
        placeholder="Top"
        color="blue"
        InputProps={{ placeholder: "Slot", color: "red" } as ComboboxInputProps}
      />,
    );
    expect(screen.getByRole("combobox")).toHaveAttribute("placeholder", "Top");
    const wrapper = document.querySelector("[data-slot='input-wrapper']");
    expect(wrapper).toHaveClass("palette-blue");
    expect(wrapper).not.toHaveClass("palette-red");
  });

  /* The actions ride the input's `after`, so a slot `after` must not replace
     them. */
  it.each([
    ["content", "Slot"],
    ["null", null],
  ])(
    "keeps the Clear and Trigger buttons when the slot passes %s as after",
    async (_, after) => {
      const user = userEvent.setup();
      render(
        <Combobox
          items={items}
          defaultValue="banana"
          InputProps={{ after } as ComboboxInputProps}
        />,
      );

      const clear = screen.getByRole("button", { name: "Clear selection" });
      const trigger = screen.getByRole("button", { name: "Toggle dropdown" });
      expect(
        document.querySelector("[data-slot='combobox-actions']"),
      ).not.toHaveTextContent("Slot");

      await user.click(trigger);
      expect(screen.getByRole("listbox")).toBeInTheDocument();

      await user.click(clear);
      expect(screen.getByRole("combobox")).toHaveValue("");
    },
  );

  /* Type-level only: `pnpm typecheck` fails if a directive goes unused. */
  it("rejects InputProps the control owns", () => {
    // @ts-expect-error -- `name` is set on Combobox itself
    void (<Combobox InputProps={{ name: "other" }} />);
    // @ts-expect-error -- `placeholder` is set on Combobox itself
    void (<Combobox InputProps={{ placeholder: "Other" }} />);
    // @ts-expect-error -- `label` is set on Combobox itself
    void (<Combobox InputProps={{ label: "Other" }} />);
    // @ts-expect-error -- `description` is set on Combobox itself
    void (<Combobox InputProps={{ description: "Other" }} />);
    // @ts-expect-error -- `action` is set on Combobox itself
    void (<Combobox InputProps={{ action: "Other" }} />);
    // @ts-expect-error -- `before` is set on Combobox itself
    void (<Combobox InputProps={{ before: "Other" }} />);
    // @ts-expect-error -- `after` carries Combobox's Clear and Trigger buttons
    void (<Combobox InputProps={{ after: "Other" }} />);
    // @ts-expect-error -- `size` is set on Combobox itself
    void (<Combobox InputProps={{ size: "small" }} />);
    // @ts-expect-error -- `variant` is set on Combobox itself
    void (<Combobox InputProps={{ variant: "ghost" }} />);
    // @ts-expect-error -- `w` is set on Combobox itself
    void (<Combobox InputProps={{ w: null }} />);
    // @ts-expect-error -- `color` is set on Combobox itself
    void (<Combobox InputProps={{ color: "blue" }} />);
    // @ts-expect-error -- `disabled` is set on Combobox itself
    void (<Combobox InputProps={{ disabled: true }} />);
    // @ts-expect-error -- `onFocus` is set on Combobox itself
    void (<Combobox InputProps={{ onFocus: () => {} }} />);
    // @ts-expect-error -- `onBlur` is set on Combobox itself
    void (<Combobox InputProps={{ onBlur: () => {} }} />);
  });
});

describe("Combobox PopupProps", () => {
  const items = ["apple", "banana"];

  it("reaches the popup", async () => {
    const user = userEvent.setup();
    render(<Combobox items={items} PopupProps={{ "aria-label": "Fruits" }} />);

    await user.click(screen.getByRole("button", { name: "Toggle dropdown" }));

    expect(
      document.querySelector("[data-slot='combobox-popup']"),
    ).toHaveAttribute("aria-label", "Fruits");
  });

  it("lets a top-level color win over one in the slot", async () => {
    const user = userEvent.setup();
    render(
      <Combobox
        items={items}
        color="blue"
        PopupProps={{ color: "red" } as ComboboxPopupProps}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Toggle dropdown" }));

    const popup = document.querySelector("[data-slot='combobox-popup']");
    expect(popup).toHaveClass("palette-blue");
    expect(popup).not.toHaveClass("palette-red");
  });

  /* Type-level only: `pnpm typecheck` fails if a directive goes unused. */
  it("rejects PopupProps the control owns", () => {
    // @ts-expect-error -- `color` is set on Combobox itself
    void (<Combobox PopupProps={{ color: "blue" }} />);
    // @ts-expect-error -- Combobox renders the popup's list itself
    void (<Combobox PopupProps={{ children: "Other" }} />);
  });
});

describe("ComboboxInput FieldProps", () => {
  const items = ["apple", "banana"];

  it("lets the part's own label win over one in FieldProps", () => {
    render(
      <ComboboxRoot items={items}>
        <ComboboxInput
          label="Top"
          FieldProps={{ label: "Slot" } as ComboboxInputProps["FieldProps"]}
        />
      </ComboboxRoot>,
    );
    expect(screen.getByText("Top")).toBeInTheDocument();
    expect(screen.queryByText("Slot")).not.toBeInTheDocument();
  });

  it("lets the part's own w win over one in FieldProps", () => {
    const { container } = render(
      <ComboboxRoot items={items}>
        <ComboboxInput
          w={200}
          FieldProps={{ w: "full" } as ComboboxInputProps["FieldProps"]}
        />
      </ComboboxRoot>,
    );
    expect(container.querySelector("[data-slot='field-root']")).toHaveAttribute(
      "data-ui-w",
      "200",
    );
  });
});

describe("Combobox ListProps", () => {
  const items = ["apple", "banana"];

  it("reaches the list", async () => {
    const user = userEvent.setup();
    render(<Combobox items={items} ListProps={{ id: "fruits" }} />);

    await user.click(screen.getByRole("button", { name: "Toggle dropdown" }));

    expect(
      document.querySelector("[data-slot='combobox-list']"),
    ).toHaveAttribute("id", "fruits");
  });

  /* Type-level only: `pnpm typecheck` fails if a directive goes unused. */
  it("rejects ListProps the control owns", () => {
    // @ts-expect-error -- Combobox renders the rows itself
    void (<Combobox ListProps={{ children: "Other" }} />);
  });
});

describe("ComboboxStatus loading", () => {
  const renderStatus = (props: ComboboxStatusProps) => (
    <ComboboxRoot items={["apple"]} open>
      <ComboboxPortal>
        <ComboboxPositioner>
          <ComboboxPopup>
            <ComboboxStatus {...props} />
          </ComboboxPopup>
        </ComboboxPositioner>
      </ComboboxPortal>
    </ComboboxRoot>
  );
  const getStatus = () =>
    document.querySelector("[data-slot='combobox-status']");
  const getSpinner = () =>
    document.querySelector("[data-slot='combobox-status-spinner']");

  it("leads its children with a spinner hidden from screen readers", () => {
    render(renderStatus({ loading: true, children: "Loading…" }));

    const spinner = getSpinner();
    expect(getStatus()).toContainElement(spinner as SVGElement);
    expect(spinner).toHaveAttribute("aria-hidden", "true");
    expect(
      spinner!.compareDocumentPosition(screen.getByText(/^Loading…/)) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it("shows no spinner unless loading", () => {
    render(renderStatus({ children: "3 results" }));

    expect(getStatus()).toHaveTextContent("3 results");
    expect(getSpinner()).not.toBeInTheDocument();
  });

  it.each([undefined, null, false, ""])(
    "renders nothing while loading with %j as children",
    (children) => {
      render(renderStatus({ loading: true, children }));

      expect(getStatus()).toBeEmptyDOMElement();
    },
  );

  it("keeps the same live region as the content comes and goes", () => {
    const { rerender } = render(renderStatus({}));
    const status = getStatus();
    expect(status).toHaveAttribute("role", "status");
    expect(status).toHaveAttribute("aria-live", "polite");

    rerender(renderStatus({ loading: true, children: "Loading…" }));
    expect(getStatus()).toBe(status);
    expect(status).toHaveTextContent("Loading…");

    rerender(renderStatus({ children: "3 results" }));
    expect(getStatus()).toBe(status);
    expect(status).toHaveTextContent("3 results");

    rerender(renderStatus({}));
    expect(getStatus()).toBe(status);
    expect(status).toBeEmptyDOMElement();
  });
});

describe("ComboboxEmpty children", () => {
  const renderEmpty = (props: ComboboxEmptyProps) => (
    <ComboboxRoot items={[]} open>
      <ComboboxPortal>
        <ComboboxPositioner>
          <ComboboxPopup>
            <ComboboxEmpty {...props} />
          </ComboboxPopup>
        </ComboboxPositioner>
      </ComboboxPortal>
    </ComboboxRoot>
  );
  const getEmpty = () => document.querySelector("[data-slot='combobox-empty']");

  it("falls back to its message when children are undefined", () => {
    render(renderEmpty({ children: undefined }));

    expect(getEmpty()).toHaveTextContent("No results found.");
  });

  it("shows nothing while children are null, and stays mounted", () => {
    const { rerender } = render(renderEmpty({ children: null }));
    const empty = getEmpty();
    expect(empty).toBeEmptyDOMElement();

    rerender(renderEmpty({}));
    expect(getEmpty()).toBe(empty);
    expect(empty).toHaveTextContent("No results found.");
  });
});

describe("Combobox lazily loaded list", () => {
  it("shows the loading row alone, then the items", async () => {
    const user = userEvent.setup();
    render(<LazyItems />);

    await user.click(screen.getByRole("combobox"));

    expect(
      document.querySelector("[data-slot='combobox-status']"),
    ).toHaveTextContent("Loading…");
    expect(screen.queryByText(/No results found/)).not.toBeInTheDocument();

    expect(
      await screen.findByRole("option", { name: "Canada" }, { timeout: 5000 }),
    ).toBeInTheDocument();
    expect(
      document.querySelector("[data-slot='combobox-status']"),
    ).toBeEmptyDOMElement();

    await user.type(screen.getByRole("combobox"), "zzz");
    expect(await screen.findByText(/No results found/)).toBeInTheDocument();
  });
});

/* A row draws its `children` in place of its label, so a custom row needs no
   `render` of its own to get out of the way. */
describe("Combobox custom rows", () => {
  const renderRow = (row: React.ReactNode) =>
    render(
      <ComboboxRoot inline defaultValue="ada">
        <ComboboxInput />
        <ComboboxList>{row}</ComboboxList>
      </ComboboxRoot>,
    );

  it("renders children as the whole row, with no label beside them", () => {
    renderRow(
      <ComboboxItem value="ada">
        <span data-testid="custom">Countess of Lovelace</span>
      </ComboboxItem>,
    );

    // The accessible name is exactly what the row shows, not its value.
    const option = screen.getByRole("option", { name: "Countess of Lovelace" });
    expect(option).toHaveTextContent(/^Countess of Lovelace$/);
    expect(screen.getByTestId("custom").parentElement).toBe(option);
    expect(option.children).toHaveLength(1);
  });

  it("does not add an object value's own label beside children", () => {
    renderRow(
      <ComboboxItem value={{ value: "ada", label: "Ada Lovelace" }}>
        <span>Countess of Lovelace</span>
      </ComboboxItem>,
    );

    expect(screen.getByRole("option")).toHaveTextContent(
      /^Countess of Lovelace$/,
    );
  });

  it("falls back to the label when children paint nothing", () => {
    renderRow(<ComboboxItem value="ada">{null}</ComboboxItem>);
    expect(screen.getByRole("option", { name: "ada" })).toBeInTheDocument();
  });

  it("keeps the row's class, highlight and selection", async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();
    render(
      <ComboboxRoot inline onValueChange={onValueChange}>
        <ComboboxInput />
        <ComboboxList>
          <ComboboxItem value="ada">
            <span>Countess of Lovelace</span>
          </ComboboxItem>
        </ComboboxList>
      </ComboboxRoot>,
    );

    await user.click(screen.getByRole("combobox"));
    await user.keyboard("{ArrowDown}");

    const option = screen.getByRole("option");
    expect(option).toHaveClass(popupLayerStyles["popup-layer-item"]);
    expect(option).toHaveAttribute("data-highlighted");

    await user.keyboard("{Enter}");
    expect(onValueChange).toHaveBeenCalledWith("ada", expect.anything());
  });
});

describe("ComboboxItemIndicator", () => {
  const people = ["ada", "grace"];
  const renderRows = (
    indicator: React.ReactNode,
    rootProps: { multiple?: boolean } = {},
  ) =>
    render(
      <ComboboxRoot
        inline
        defaultValue={rootProps.multiple ? ["ada"] : "ada"}
        {...rootProps}
      >
        <ComboboxInput />
        <ComboboxList>
          {people.map((person) => (
            <ComboboxItem key={person} value={person}>
              <span>{person}</span>
              {indicator}
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxRoot>,
    );
  const indicatorIn = (name: string | RegExp) =>
    screen
      .getByRole("option", { name })
      .querySelector("[data-slot='combobox-item-indicator']") as Element;

  it("shows a check by default and stays out of the row's name", () => {
    renderRows(<ComboboxItemIndicator />);

    expect(indicatorIn("ada").querySelector("svg")).toBeInTheDocument();
    expect(indicatorIn("ada")).toHaveAttribute("aria-hidden", "true");
    // Base UI's own `✔️` would show up in the row's text.
    expect(screen.getByRole("option", { name: "ada" })).toHaveTextContent(
      /^ada$/,
    );
  });

  it("takes children in place of the check", () => {
    renderRows(
      <ComboboxItemIndicator>
        <i data-testid="mark" />
      </ComboboxItemIndicator>,
    );

    expect(indicatorIn("ada")).toContainElement(
      screen.getAllByTestId("mark")[0],
    );
    expect(indicatorIn("ada").querySelector("svg")).not.toBeInTheDocument();
  });

  /* Mounted on every row, so picking one never changes its width. The CSS
     alone keeps it off the rows that are not picked. */
  it("is mounted on every row and visible only on the selected one", async () => {
    const user = userEvent.setup();
    renderRows(<ComboboxItemIndicator />, { multiple: true });

    expect(indicatorIn("ada")).toHaveAttribute("data-selected");
    expect(getComputedStyle(indicatorIn("ada")).visibility).not.toBe("hidden");
    const before = indicatorIn("grace");
    expect(getComputedStyle(before).visibility).toBe("hidden");

    await user.click(screen.getByRole("option", { name: "grace" }));

    expect(indicatorIn("grace")).toBe(before);
    expect(getComputedStyle(before).visibility).not.toBe("hidden");
  });

  it("mounts on the selected row only with keepMounted={false}", () => {
    renderRows(<ComboboxItemIndicator keepMounted={false} />);
    expect(indicatorIn("ada")).toBeInTheDocument();
    expect(indicatorIn("grace")).toBeNull();
  });

  it("merges className and forwards the ref and other props", () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <ComboboxRoot inline defaultValue="ada">
        <ComboboxList>
          <ComboboxItem value="ada">
            <ComboboxItemIndicator ref={ref} className="caller" id="mark" />
          </ComboboxItem>
        </ComboboxList>
      </ComboboxRoot>,
    );

    expect(ref.current).toHaveClass(
      "caller",
      comboboxStyles["combobox-item-indicator"],
    );
    expect(ref.current).toHaveAttribute("id", "mark");
  });

  it("moves with the selection in the custom rows example", async () => {
    const user = userEvent.setup();
    render(<CustomRows />);
    const input = screen.getByRole("combobox");

    await user.click(input);
    expect(indicatorIn(/Ada Lovelace/)).toHaveAttribute("data-selected");

    await user.click(screen.getByRole("option", { name: /Grace Hopper/ }));
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(input).toHaveValue("Grace Hopper");

    await user.click(input);
    expect(indicatorIn(/Grace Hopper/)).toHaveAttribute("data-selected");
    expect(indicatorIn(/Ada Lovelace/)).not.toHaveAttribute("data-selected");
  });
});

describe("Combobox keywords", () => {
  type Country = { value: string; label: string; keywords?: string[] };
  const netherlands: Country = {
    value: "nl",
    label: "Netherlands",
    keywords: ["Holland", "Dutch"],
  };
  const austria: Country = {
    value: "at",
    label: "Austria",
    keywords: ["Österreich"],
  };
  const france: Country = { value: "fr", label: "France" };
  const countries = [netherlands, austria, france];

  /** The composed parts, with the rows flat or one group per `items` group. */
  const Composed = <Multiple extends boolean = false>({
    grouped,
    ...props
  }: ComboboxRootProps<Country, Multiple> & { grouped?: boolean }) => {
    const row = (item: Country) => (
      <ComboboxItem key={item.value} value={item} />
    );

    return (
      <ComboboxRoot<Country, Multiple> {...props}>
        <ComboboxInput />
        <ComboboxPortal>
          <ComboboxPositioner>
            <ComboboxPopup>
              <ComboboxList>
                {grouped
                  ? (group: { label: string; items: Country[] }) => (
                      <ComboboxGroup key={group.label} items={group.items}>
                        <ComboboxGroupLabel>{group.label}</ComboboxGroupLabel>
                        {group.items.map(row)}
                      </ComboboxGroup>
                    )
                  : row}
              </ComboboxList>
              <ComboboxEmpty />
            </ComboboxPopup>
          </ComboboxPositioner>
        </ComboboxPortal>
      </ComboboxRoot>
    );
  };

  const optionsFor = async (query: string) => {
    const user = userEvent.setup();
    const input = screen.getByRole("combobox");
    await user.clear(input);
    await user.type(input, query);
    return screen.queryAllByRole("option").map((option) => option.textContent);
  };

  for (const [name, Subject] of [
    ["the monolith", Combobox<Country>],
    ["the composed parts", Composed<false>],
  ] as const) {
    describe(`on ${name}`, () => {
      it("matches a keyword and never shows it", async () => {
        render(<Subject items={countries} />);

        expect(await optionsFor("holl")).toEqual(["Netherlands"]);
        expect(screen.queryByText(/holland/i)).not.toBeInTheDocument();
      });

      it("matches the label, with or without keywords beside it", async () => {
        render(<Subject items={countries} />);

        expect(await optionsFor("nether")).toEqual(["Netherlands"]);
        expect(await optionsFor("fran")).toEqual(["France"]);
        expect(await optionsFor("zzz")).toEqual([]);
      });

      it("uses a custom filter and ignores keywords", async () => {
        const filter = vi.fn((item: Country, query: string) =>
          item.label.toLowerCase().startsWith(query),
        );
        render(<Subject items={countries} filter={filter} />);

        expect(await optionsFor("holl")).toEqual([]);
        expect(await optionsFor("net")).toEqual(["Netherlands"]);
        expect(filter).toHaveBeenCalled();
      });

      it("keeps filter={null} as no filtering", async () => {
        render(<Subject items={countries} filter={null} />);

        expect(await optionsFor("zzz")).toHaveLength(countries.length);
      });
    });
  }

  it("uses a custom filter from RootProps", async () => {
    render(<Combobox items={countries} RootProps={{ filter: () => false }} />);

    expect(await optionsFor("holl")).toEqual([]);
  });

  it("matches keywords without regard to case or accents, as labels do", async () => {
    render(<Combobox items={countries} />);

    expect(await optionsFor("OSTERREICH")).toEqual(["Austria"]);
  });

  it("matches keywords in the root's locale", async () => {
    // Swedish sorts "ö" as its own letter, so "o" does not match it.
    render(<Combobox items={countries} locale="sv" />);

    expect(await optionsFor("osterreich")).toEqual([]);
    expect(await optionsFor("österreich")).toEqual(["Austria"]);
  });

  it("matches a label from itemToStringLabel beside the keywords", async () => {
    render(
      <Combobox
        items={[{ code: "nl", name: "Netherlands", keywords: ["Holland"] }]}
        itemToStringLabel={(item) => item.name}
      />,
    );

    expect(await optionsFor("nether")).toEqual(["Netherlands"]);
    expect(await optionsFor("holl")).toEqual(["Netherlands"]);
    expect(await optionsFor("nl")).toEqual([]);
  });

  it("matches keywords inside groups and drops the groups left empty", async () => {
    render(
      <Composed
        grouped
        items={[
          { label: "North", items: [netherlands] },
          { label: "South", items: [austria, france] },
        ]}
      />,
    );

    expect(await optionsFor("dutch")).toEqual(["Netherlands"]);
    expect(screen.getByText("North")).toBeInTheDocument();
    expect(screen.queryByText("South")).not.toBeInTheDocument();
  });

  it("matches keywords in multiple mode and selects the whole record", async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();
    render(
      <Composed
        multiple
        items={countries}
        defaultValue={[france]}
        onValueChange={onValueChange}
      />,
    );

    expect(await optionsFor("dutch")).toEqual(["Netherlands"]);
    await user.click(screen.getByRole("option"));

    expect(onValueChange).toHaveBeenCalledWith(
      [france, netherlands],
      expect.anything(),
    );
  });

  it("lists every option on open while the query is the selected label", async () => {
    const user = userEvent.setup();
    render(<Combobox items={countries} defaultValue={netherlands} />);

    await user.click(screen.getByRole("combobox"));

    expect(screen.getByRole("combobox")).toHaveValue("Netherlands");
    expect(screen.getAllByRole("option")).toHaveLength(countries.length);
  });

  it("ignores a keywords field that is not an array of strings", async () => {
    render(
      <Combobox
        items={[
          { value: "a", label: "Text", keywords: "holland" },
          { value: "b", label: "Null", keywords: null },
          { value: "c", label: "Record", keywords: { holland: true } },
          { value: "d", label: "Mixed", keywords: [null, 7, {}, "holland"] },
        ]}
      />,
    );

    expect(await optionsFor("holland")).toEqual(["Mixed"]);
    expect(await optionsFor("7")).toEqual([]);
    expect(await optionsFor("text")).toEqual(["Text"]);
  });
});

describe("Combobox popup part sizes", () => {
  const TIERS = ["small", "medium", "large"] as const;
  const PARTS = ["combobox-list", "combobox-empty", "combobox-status"];
  const part = (slot: string) =>
    document.querySelector<HTMLElement>(`[data-slot='${slot}']`)!;

  const renderParts = (size?: (typeof TIERS)[number]) =>
    render(
      <ComboboxRoot items={["apple"]} defaultOpen>
        <ComboboxInput />
        <ComboboxPortal>
          <ComboboxPositioner>
            <ComboboxPopup>
              <ComboboxStatus size={size}>One fruit</ComboboxStatus>
              <ComboboxList size={size}>
                {(item: string) => <ComboboxItem key={item} value={item} />}
              </ComboboxList>
              <ComboboxEmpty size={size} />
            </ComboboxPopup>
          </ComboboxPositioner>
        </ComboboxPortal>
      </ComboboxRoot>,
    );

  it.each(TIERS)("gives all three parts the %s tier", (size) => {
    renderParts(size);
    for (const slot of PARTS) {
      expect(part(slot)).toHaveClass(popupLayerStyles[`size-${size}`]);
      expect(part(slot)).not.toHaveAttribute("size");
    }
    expect(part("combobox-status")).toHaveClass(
      popupLayerStyles["popup-layer-status-sized"],
    );
    expect(part("combobox-list")).toHaveClass(
      popupLayerStyles["popup-layer-list"],
    );
  });

  it("adds no tier class without a size", () => {
    renderParts();
    for (const slot of PARTS) {
      for (const size of TIERS) {
        expect(part(slot)).not.toHaveClass(popupLayerStyles[`size-${size}`]);
      }
    }
    expect(part("combobox-status")).not.toHaveClass(
      popupLayerStyles["popup-layer-status-sized"],
    );
  });

  it("keeps the status's tier and row padding while it is loading", () => {
    render(
      <ComboboxRoot items={["apple"]} open>
        <ComboboxPortal>
          <ComboboxPositioner>
            <ComboboxPopup>
              <ComboboxStatus size="small" loading>
                Loading…
              </ComboboxStatus>
            </ComboboxPopup>
          </ComboboxPositioner>
        </ComboboxPortal>
      </ComboboxRoot>,
    );

    const status = part("combobox-status");
    expect(status).toHaveClass(
      popupLayerStyles["size-small"],
      popupLayerStyles["popup-layer-status-sized"],
    );
    expect(status).toContainElement(part("combobox-status-spinner"));
    expect(status).toHaveTextContent("Loading…");
  });

  it("gives the monolith's empty message the list's size, not the input's", () => {
    const { unmount } = render(
      <Combobox items={["apple"]} defaultOpen ListProps={{ size: "small" }} />,
    );
    expect(part("combobox-list")).toHaveClass(popupLayerStyles["size-small"]);
    expect(part("combobox-empty")).toHaveClass(popupLayerStyles["size-small"]);
    unmount();

    render(<Combobox items={["apple"]} defaultOpen size="small" />);
    for (const slot of ["combobox-list", "combobox-empty"]) {
      expect(part(slot)).not.toHaveClass(popupLayerStyles["size-small"]);
    }
  });
});

describe("Combobox backdrop", () => {
  const items = ["apple", "banana"];
  const backdrop = () =>
    document.querySelector('[data-slot="combobox-backdrop"]');

  it("renders no backdrop while closed", () => {
    render(<Combobox items={items} />);
    expect(backdrop()).not.toBeInTheDocument();
  });

  it("dims the page by default when open", () => {
    render(<Combobox items={items} open />);
    expect(backdrop()).toHaveClass(popupLayerStyles["popup-layer-backdrop"]);
    expect(backdrop()).toHaveAttribute("data-open");
  });

  it("omits the backdrop when opted out", () => {
    render(<Combobox items={items} open backdrop={false} />);

    // The list still opens — only the dimming is gone.
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    expect(backdrop()).not.toBeInTheDocument();
  });

  it("merges a caller's className from BackdropProps with its own class", () => {
    render(
      <Combobox items={items} open BackdropProps={{ className: "caller" }} />,
    );
    expect(backdrop()).toHaveClass(
      "caller",
      popupLayerStyles["popup-layer-backdrop"],
    );
  });
});
