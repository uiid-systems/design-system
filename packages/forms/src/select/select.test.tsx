import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { describe, it, expect, expectTypeOf, vi } from "vitest";

import { Select } from "./select";
import type {
  SelectItemProps,
  SelectPopupProps,
  SelectProps,
  SelectTriggerProps,
  SelectValueProps,
} from "./select.types";
import {
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
} from "./subcomponents";

import inputStyles from "../input/input.module.css";
import popupLayerStyles from "../shared/popup-layer/popup-layer.module.css";
import styles from "./select.module.css";

describe("Select", () => {
  const defaultItems = [
    { value: "a", label: "Option A" },
    { value: "b", label: "Option B" },
    { value: "c", label: "Option C" },
  ];

  it("renders a combobox element", () => {
    render(<Select items={defaultItems} />);
    expect(screen.getByRole("combobox")).toBeInTheDocument();
  });

  it("renders with data-slot attribute", () => {
    render(<Select items={defaultItems} />);
    expect(screen.getByRole("combobox")).toHaveAttribute(
      "data-slot",
      "select-trigger",
    );
  });

  it("displays first item label by default", () => {
    render(<Select items={defaultItems} />);
    expect(screen.getByText("Option A")).toBeInTheDocument();
  });

  it("supports defaultValue", () => {
    render(<Select items={defaultItems} defaultValue="b" />);
    expect(screen.getByText("Option B")).toBeInTheDocument();
  });

  it("supports placeholder", () => {
    render(<Select items={defaultItems} placeholder="Select an option..." />);
    expect(screen.getByText("Select an option...")).toBeInTheDocument();
  });

  it("opens dropdown when clicked", async () => {
    const user = userEvent.setup();
    render(<Select items={defaultItems} />);

    const trigger = screen.getByRole("combobox");
    await user.click(trigger);

    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  it("displays all items when opened", async () => {
    const user = userEvent.setup();
    render(<Select items={defaultItems} />);

    await user.click(screen.getByRole("combobox"));

    expect(
      screen.getByRole("option", { name: /option a/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: /option b/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: /option c/i }),
    ).toBeInTheDocument();
  });

  it("selects item when clicked", async () => {
    const user = userEvent.setup();
    render(<Select items={defaultItems} />);

    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: /option b/i }));

    // Selected value is displayed in the trigger
    const trigger = screen.getByRole("combobox");
    expect(trigger).toHaveTextContent("Option B");
  });

  it("supports controlled value via RootProps", async () => {
    const handleChange = vi.fn();

    const ControlledSelect = () => {
      const [value, setValue] = useState("a");
      return (
        <Select
          items={defaultItems}
          RootProps={{
            value,
            onValueChange: (v) => {
              setValue(v as string);
              handleChange(v);
            },
          }}
        />
      );
    };

    const user = userEvent.setup();
    render(<ControlledSelect />);

    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: /option b/i }));

    expect(handleChange).toHaveBeenCalledWith("b");
  });

  it("renders with label", () => {
    render(<Select items={defaultItems} label="Choose option" />);
    expect(screen.getByText("Choose option")).toBeInTheDocument();
  });

  it("renders with description", () => {
    render(<Select items={defaultItems} description="Helper text" />);
    expect(screen.getByText("Helper text")).toBeInTheDocument();
  });

  it("hands an action to its field's label row", () => {
    const { container } = render(
      <Select
        items={defaultItems}
        label="Choose option"
        action={<button type="button">Reset</button>}
      />,
    );
    const action = container.querySelector("[data-slot='field-action']");
    expect(action).toBeInTheDocument();
    expect(action?.querySelector("button")?.textContent).toBe("Reset");
  });
});

describe("Select multiple", () => {
  const defaultItems = [
    { value: "a", label: "Option A" },
    { value: "b", label: "Option B" },
    { value: "c", label: "Option C" },
  ];

  // ============================================
  // RENDERING
  // ============================================

  it("renders a combobox element", () => {
    render(<Select multiple items={defaultItems} />);
    expect(screen.getByRole("combobox")).toBeInTheDocument();
  });

  it("renders with data-slot attribute", () => {
    render(<Select multiple items={defaultItems} />);
    expect(screen.getByRole("combobox")).toHaveAttribute(
      "data-slot",
      "select-trigger",
    );
  });

  it("starts with no selection by default", () => {
    render(<Select multiple items={defaultItems} />);
    const trigger = screen.getByRole("combobox");
    expect(trigger).not.toHaveTextContent("Option A");
    expect(trigger).not.toHaveTextContent("Option B");
    expect(trigger).not.toHaveTextContent("Option C");
  });

  it("supports placeholder", () => {
    render(
      <Select multiple items={defaultItems} placeholder="Select options..." />,
    );
    expect(screen.getByText("Select options...")).toBeInTheDocument();
  });

  it("supports defaultValue with single item", () => {
    render(<Select multiple items={defaultItems} defaultValue={["b"]} />);
    expect(screen.getByRole("combobox")).toHaveTextContent("Option B");
  });

  it("supports defaultValue with multiple items", () => {
    render(<Select multiple items={defaultItems} defaultValue={["a", "c"]} />);
    expect(screen.getByRole("combobox")).toHaveTextContent(
      "Option A, Option C",
    );
  });

  // ============================================
  // INTERACTIONS
  // ============================================

  it("opens dropdown when clicked", async () => {
    const user = userEvent.setup();
    render(<Select multiple items={defaultItems} />);

    await user.click(screen.getByRole("combobox"));

    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  it("displays all items when opened", async () => {
    const user = userEvent.setup();
    render(<Select multiple items={defaultItems} />);

    await user.click(screen.getByRole("combobox"));

    expect(
      screen.getByRole("option", { name: /option a/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: /option b/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: /option c/i }),
    ).toBeInTheDocument();
  });

  it("selects item when clicked", async () => {
    const user = userEvent.setup();
    render(<Select multiple items={defaultItems} />);

    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: /option b/i }));

    expect(screen.getByRole("combobox")).toHaveTextContent("Option B");
  });

  it("allows selecting multiple items", async () => {
    const user = userEvent.setup();
    render(<Select multiple items={defaultItems} />);

    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: /option a/i }));
    await user.click(screen.getByRole("option", { name: /option c/i }));

    expect(screen.getByRole("combobox")).toHaveTextContent(
      "Option A, Option C",
    );
  });

  it("deselects item when clicked again", async () => {
    const user = userEvent.setup();
    render(<Select multiple items={defaultItems} defaultValue={["a", "b"]} />);

    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: /option a/i }));

    const trigger = screen.getByRole("combobox");
    expect(trigger).not.toHaveTextContent("Option A");
    expect(trigger).toHaveTextContent("Option B");
  });

  // ============================================
  // CONTROLLED STATE
  // ============================================

  it("supports controlled value via RootProps", async () => {
    const handleChange = vi.fn();

    const ControlledSelectMultiple = () => {
      const [value, setValue] = useState<string[]>(["a"]);
      return (
        <Select
          multiple
          items={defaultItems}
          RootProps={{
            value,
            onValueChange: (v) => {
              setValue(v as string[]);
              handleChange(v);
            },
          }}
        />
      );
    };

    const user = userEvent.setup();
    render(<ControlledSelectMultiple />);

    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: /option b/i }));

    expect(handleChange).toHaveBeenCalledWith(["a", "b"]);
  });

  // ============================================
  // FIELD INTEGRATION
  // ============================================

  it("renders with label", () => {
    render(<Select multiple items={defaultItems} label="Choose options" />);
    expect(screen.getByText("Choose options")).toBeInTheDocument();
  });

  it("renders with description", () => {
    render(<Select multiple items={defaultItems} description="Helper text" />);
    expect(screen.getByText("Helper text")).toBeInTheDocument();
  });
});

describe("Select required reaches the control", () => {
  const items = [
    { value: "a", label: "Option A" },
    { value: "b", label: "Option B" },
  ];

  it("marks the submitted control required", () => {
    const { container } = render(
      <Select items={items} label="Pick" placeholder="Pick one" required />,
    );

    expect(container.querySelector("input[required]")).not.toBeNull();
  });

  it("still renders the label's required marker", () => {
    const { container } = render(
      <Select items={items} label="Pick" required />,
    );

    expect(
      container.querySelector("[data-slot='field-label'][data-required]"),
    ).not.toBeNull();
  });
});

/* Base UI's Root owns the hidden input, the field registration and the
   validation props, and Field dims the label off its own root, so `disabled`
   has to reach both rather than the trigger alone. */
describe("Select hands disabled to Root and Field", () => {
  const items = [
    { value: "a", label: "Option A" },
    { value: "b", label: "Option B" },
  ];

  it("leaves a disabled select out of form submission", () => {
    const { container } = render(
      <form>
        <Select items={items} name="pick" defaultValue="b" disabled />
      </form>,
    );
    const form = container.querySelector("form") as HTMLFormElement;
    expect(new FormData(form).getAll("pick")).toEqual([]);
  });

  it("leaves a disabled multiple select out of form submission", () => {
    const { container } = render(
      <form>
        <Select
          multiple
          items={items}
          name="pick"
          defaultValue={["a", "b"]}
          disabled
        />
      </form>,
    );
    const form = container.querySelector("form") as HTMLFormElement;
    expect(new FormData(form).getAll("pick")).toEqual([]);
  });

  it("submits an enabled select's value", () => {
    const { container } = render(
      <form>
        <Select items={items} name="pick" defaultValue="b" />
      </form>,
    );
    const form = container.querySelector("form") as HTMLFormElement;
    expect(new FormData(form).getAll("pick")).toEqual(["b"]);
  });

  it("dims the label and description with a disabled select", () => {
    render(
      <Select items={items} label="Pick" description="One only" disabled />,
    );
    expect(screen.getByText("Pick")).toHaveAttribute("data-disabled");
    expect(screen.getByText("One only")).toHaveAttribute("data-disabled");
  });

  it("leaves the label and description undimmed while enabled", () => {
    render(<Select items={items} label="Pick" description="One only" />);
    expect(screen.getByText("Pick")).not.toHaveAttribute("data-disabled");
    expect(screen.getByText("One only")).not.toHaveAttribute("data-disabled");
  });

  it("makes the trigger inert while disabled", async () => {
    const user = userEvent.setup();
    render(<Select items={items} disabled />);

    const trigger = screen.getByRole("combobox");
    expect(trigger).toBeDisabled();
    expect(trigger).toHaveAttribute("data-disabled");

    await user.click(trigger);

    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("keeps a required disabled select out of validation", () => {
    const { container } = render(
      <form>
        <Select
          items={items}
          name="pick"
          placeholder="Pick one"
          required
          disabled
        />
      </form>,
    );
    const form = container.querySelector("form") as HTMLFormElement;
    expect(form.checkValidity()).toBe(true);
  });

  it("still validates a required select while enabled", () => {
    const { container } = render(
      <form>
        <Select items={items} name="pick" placeholder="Pick one" required />
      </form>,
    );
    const form = container.querySelector("form") as HTMLFormElement;
    expect(form.checkValidity()).toBe(false);
  });
});

describe("Select disabled items", () => {
  const items: SelectItemProps[] = [
    { value: "a", label: "Option A" },
    { value: "b", label: "Option B", disabled: true },
  ];

  it("disables only the flagged row in an enabled select", async () => {
    const user = userEvent.setup();
    render(<Select items={items} />);

    await user.click(screen.getByRole("combobox"));

    expect(screen.getByRole("option", { name: /option b/i })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    expect(
      screen.getByRole("option", { name: /option a/i }),
    ).not.toHaveAttribute("aria-disabled", "true");
  });

  it("does not select a disabled row", async () => {
    const user = userEvent.setup();
    render(<Select items={items} />);

    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: /option b/i }));

    expect(screen.getByRole("combobox")).toHaveTextContent("Option A");
  });

  it("skips a disabled first row when it picks the default", () => {
    render(
      <Select
        items={[
          { value: "a", label: "Option A", disabled: true },
          { value: "b", label: "Option B" },
        ]}
      />,
    );

    expect(screen.getByRole("combobox")).toHaveTextContent("Option B");
  });
});

describe("Select control surface", () => {
  const items = [
    { value: "a", label: "Option A" },
    { value: "b", label: "Option B" },
  ];

  it("paints the trigger from the shared field surface", () => {
    render(<Select items={items} label="Pick" />);
    expect(screen.getByRole("combobox").className).toMatch(
      /composes-field-surface/,
    );
  });

  it("keeps the value out of the surface, so it paints no second one", () => {
    const { container } = render(<Select items={items} label="Pick" />);
    expect(
      container.querySelector("[data-slot='select-value']")?.className,
    ).not.toMatch(/composes-field-surface/);
  });

  it("renders the trigger as a real button", () => {
    render(<Select items={items} label="Pick" />);
    expect(screen.getByRole("combobox").tagName).toBe("BUTTON");
  });

  /* The trigger renders through `Group`, whose Box reset outranks the
     surface's edge, so it takes Input's restated one or its border is zero
     wide — which also hid the invalid edge. */
  it("restates the edge the layout primitive would otherwise zero", () => {
    render(<Select items={items} label="Pick" />);
    expect(screen.getByRole("combobox").className).toMatch(/input-edge/);
  });
});

/*
 * Base UI hands Select.List's render element a `base-ui-disable-scrollbar`
 * class. List used to let that replace its own `.list`, so the `marker="none"`
 * rule stopped matching and every option drew a disc bullet. Base UI only
 * passes that class while scroll arrows are mounted, which Select does only in
 * the default aligned mode, so the test renders there and checks both classes:
 * the collision happened and List's class survived it.
 */
describe("Select list markers", () => {
  const items = [
    { value: "a", label: "Option A" },
    { value: "b", label: "Option B" },
  ];

  it("keeps List's own class alongside the one Base UI passes", async () => {
    const user = userEvent.setup();
    render(<Select multiple items={items} />);

    await user.click(screen.getByRole("combobox"));

    const list = document.querySelector("[data-slot='select-list']");
    expect(list).toHaveAttribute("data-marker", "none");
    expect(list).toHaveClass("base-ui-disable-scrollbar");
    expect(list?.className).toMatch(/(^|\s)_list_/);
  });
});

/*
 * Base UI hides the list's scrollbar whenever a scroll arrow is mounted, unless
 * the select was opened by touch. The arrows only belong where Base UI aligns
 * the selected row with the trigger; anchored below it, the list scrolls with
 * a normal scrollbar.
 */
describe("Select scroll arrows", () => {
  const items = Array.from({ length: 50 }, (_, i) => ({
    value: `${i + 1}`,
    label: `Option ${i + 1}`,
  }));

  it("leaves the list's scrollbar alone when not aligned with the trigger", async () => {
    const user = userEvent.setup();
    render(
      <Select
        items={items}
        label="Pick"
        PositionerProps={{ alignItemWithTrigger: false }}
      />,
    );

    await user.click(screen.getByRole("combobox"));

    expect(await screen.findByRole("listbox")).not.toHaveClass(
      "base-ui-disable-scrollbar",
    );
  });

  /* The arrows only render while the list can scroll their way, so the class
     is the one visible sign that they are mounted. */
  it("lets Base UI hide the scrollbar when aligned with the trigger", async () => {
    const user = userEvent.setup();
    render(<Select items={items} label="Pick" />);

    await user.click(screen.getByRole("combobox"));

    expect(await screen.findByRole("listbox")).toHaveClass(
      "base-ui-disable-scrollbar",
    );
  });
});

describe("Select color", () => {
  const items = [
    { value: "a", label: "Option A" },
    { value: "b", label: "Option B" },
  ];

  it("tints the trigger with the palette hue", () => {
    render(<Select items={items} label="Pick" color="blue" />);

    const trigger = screen.getByRole("combobox");

    expect(trigger).toHaveClass("palette-blue");
    expect(trigger.className).toMatch(/composes-field-surface-color/);
  });

  it("leaves the trigger on the plain surface with no color", () => {
    render(<Select items={items} label="Pick" />);

    expect(screen.getByRole("combobox").className).not.toMatch(
      /composes-field-surface-color/,
    );
  });

  /*
   * The popup is portalled out of the trigger's subtree, so no class on the
   * trigger can reach it — the hue has to arrive as a prop.
   */
  it("tints the popup with the same hue", async () => {
    const user = userEvent.setup();
    render(<Select items={items} label="Pick" color="blue" />);

    await user.click(screen.getByRole("combobox"));

    expect(document.querySelector("[data-slot='select-popup']")).toHaveClass(
      "palette-blue",
    );
  });

  /* Card is always a palette hue; an unset `color` must land on its default. */
  it("leaves the popup on Card's neutral hue with no color", async () => {
    const user = userEvent.setup();
    render(<Select items={items} label="Pick" />);

    await user.click(screen.getByRole("combobox"));

    expect(document.querySelector("[data-slot='select-popup']")).toHaveClass(
      "palette-neutral",
    );
  });
});

/*
 * A row can draw an element instead of the `icon` / `label` / `description`
 * block. `label` keeps its other two jobs — the trigger's text and the
 * typeahead key — which is why it stays a required string rather than widening
 * to a node.
 */
describe("Select item children", () => {
  const items: SelectItemProps[] = [
    {
      value: "a",
      label: "Option A",
      children: <span data-testid="custom-row">Drawn by children</span>,
    },
    { value: "b", label: "Option B" },
  ];

  it("draws the node inside the row", async () => {
    const user = userEvent.setup();
    render(<Select items={items} placeholder="Pick one" />);

    await user.click(screen.getByRole("combobox"));

    expect(screen.getByTestId("custom-row")).toBeInTheDocument();
  });

  /* The popup lays the indicator out against the row wrapper as a direct
     child, so children must go through it rather than replace it. */
  it("keeps the row wrapper the indicator is laid out against", async () => {
    const user = userEvent.setup();
    render(<Select items={items} placeholder="Pick one" />);

    await user.click(screen.getByRole("combobox"));

    const row = screen
      .getByTestId("custom-row")
      .closest("[data-slot='list-item']");

    expect(row?.parentElement).toHaveAttribute("data-slot", "select-item");
  });

  it("shows the item's label in the trigger, not the node", async () => {
    const user = userEvent.setup();
    render(<Select items={items} placeholder="Pick one" />);

    await user.click(screen.getByRole("combobox"));
    await user.click(
      screen.getByRole("option", { name: /drawn by children/i }),
    );

    const trigger = screen.getByRole("combobox");
    expect(trigger).toHaveTextContent("Option A");
    expect(trigger).not.toHaveTextContent("Drawn by children");
  });

  it("leaves rows without children on the default label block", async () => {
    const user = userEvent.setup();
    render(<Select items={items} placeholder="Pick one" />);

    await user.click(screen.getByRole("combobox"));

    expect(
      screen.getByRole("option", { name: /option b/i }),
    ).toBeInTheDocument();
  });

  it("renders children passed to a composed SelectItem", async () => {
    const user = userEvent.setup();
    render(
      <Select placeholder="Pick one">
        <SelectItem value="a" label="Option A">
          <span data-testid="composed-row">Drawn by children</span>
        </SelectItem>
      </Select>,
    );

    await user.click(screen.getByRole("combobox"));

    expect(screen.getByTestId("composed-row")).toBeInTheDocument();
  });
});

/*
 * Base UI resolves the trigger's text from Root's `items` alone, so a select
 * composed from `SelectItem` children used to fall through to the raw value.
 * The labels are right there on the children; Select reads them off.
 */
describe("Select composed label resolution", () => {
  /* Shaped like a `SelectItem` and claiming the same value, to prove the walk
     stops at the row rather than descending into what the row draws. */
  const Decoy = ({ label }: { value: string; label: string }) => (
    <span>{label}</span>
  );

  it("shows the child's label in the trigger, not the raw value", async () => {
    const user = userEvent.setup();
    render(
      <Select placeholder="Pick one">
        <SelectItem value="sans" label="Sans-serif" />
        <SelectItem value="mono" label="Monospace" />
      </Select>,
    );

    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: /monospace/i }));

    const trigger = screen.getByRole("combobox");
    expect(trigger).toHaveTextContent("Monospace");
    expect(trigger).not.toHaveTextContent("mono,");
  });

  /* Children arrive wrapped in fragments as often as not. */
  it("reads labels through a fragment", async () => {
    const user = userEvent.setup();
    render(
      <Select placeholder="Pick one">
        <>
          <SelectItem value="sans" label="Sans-serif" />
          <SelectItem value="mono" label="Monospace" />
        </>
      </Select>,
    );

    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: /monospace/i }));

    expect(screen.getByRole("combobox")).toHaveTextContent("Monospace");
  });

  it("joins resolved labels in multiple mode", async () => {
    const user = userEvent.setup();
    render(
      <Select multiple placeholder="Pick some">
        <SelectItem value="sans" label="Sans-serif" />
        <SelectItem value="mono" label="Monospace" />
      </Select>,
    );

    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: /sans-serif/i }));
    await user.click(screen.getByRole("option", { name: /monospace/i }));

    expect(screen.getByRole("combobox")).toHaveTextContent(
      "Sans-serif, Monospace",
    );
  });

  /* A custom row's own markup must not be mistaken for an item. */
  it("ignores value/label props inside a row's children", async () => {
    const user = userEvent.setup();
    render(
      <Select placeholder="Pick one">
        <SelectItem value="sans" label="Sans-serif">
          <Decoy value="sans" label="Decoy" />
        </SelectItem>
      </Select>,
    );

    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: /decoy/i }));

    expect(screen.getByRole("combobox")).toHaveTextContent("Sans-serif");
    expect(screen.getByRole("combobox")).not.toHaveTextContent("Decoy");
  });

  it("still opens empty rather than preselecting the first child", () => {
    render(
      <Select placeholder="Pick one">
        <SelectItem value="sans" label="Sans-serif" />
      </Select>,
    );

    expect(screen.getByRole("combobox")).toHaveTextContent("Pick one");
  });
});

describe("Select groups", () => {
  const renderGrouped = () =>
    render(
      <Select placeholder="Pick one">
        <SelectGroup>
          <SelectGroupLabel>Sans</SelectGroupLabel>
          <SelectItem value="inter" label="Inter" />
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectGroupLabel>Serif</SelectGroupLabel>
          <SelectItem value="lora" label="Lora" />
        </SelectGroup>
      </Select>,
    );

  it("resolves the trigger label from an item inside a group", async () => {
    const user = userEvent.setup();
    renderGrouped();

    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: /lora/i }));

    expect(screen.getByRole("combobox")).toHaveTextContent("Lora");
  });

  it("renders the group, label and separator parts with their slots", async () => {
    const user = userEvent.setup();
    renderGrouped();

    await user.click(screen.getByRole("combobox"));

    const groups = screen.getAllByRole("group");
    expect(groups).toHaveLength(2);
    expect(groups[0]).toHaveAttribute("data-slot", "select-group");
    expect(groups[0]).toHaveAccessibleName("Sans");
    expect(screen.getByText("Sans")).toHaveAttribute(
      "data-slot",
      "select-group-label",
    );
    /* A listbox owns only options and groups, so Base UI keeps the line out
       of the accessibility tree rather than giving it `role="separator"`. */
    const separator = document.querySelector("[data-slot='select-separator']");
    expect(separator).toHaveAttribute("role", "presentation");
    /* Not allowed on `role="presentation"`; axe reports it as critical. */
    expect(separator).not.toHaveAttribute("aria-orientation");
  });
});

describe("Select item description", () => {
  it("accepts a node, not just a string", async () => {
    const user = userEvent.setup();
    const items: SelectItemProps[] = [
      {
        value: "a",
        label: "Option A",
        description: <em data-testid="node-description">Rendered</em>,
      },
    ];

    render(<Select items={items} placeholder="Pick one" />);

    await user.click(screen.getByRole("combobox"));

    expect(screen.getByTestId("node-description")).toBeInTheDocument();
  });
});

/*
 * Base UI lines the selected row up with the trigger by measuring the row's
 * `Select.ItemText` against the value. The text element wraps the label alone,
 * so the alignment lands on the label and its text is still only the label.
 */
describe("Select item text", () => {
  const items: SelectItemProps[] = [
    { value: "a", label: "Option A", description: "First" },
    { value: "b", label: "Option B" },
  ];

  it("wraps each row's label in the text element Base UI aligns", async () => {
    const user = userEvent.setup();
    render(<Select items={items} defaultValue="a" />);

    await user.click(screen.getByRole("combobox"));

    const option = screen.getByRole("option", { name: /option a/i });
    const text = option.querySelector("[data-slot='select-item-text']");
    expect(text).toHaveTextContent(/^Option A$/);
    expect(text?.closest("[data-slot='list-text-label']")).not.toBeNull();
  });

  it("keeps the description out of the text element", async () => {
    const user = userEvent.setup();
    render(<Select items={items} defaultValue="a" />);

    await user.click(screen.getByRole("combobox"));

    const option = screen.getByRole("option", { name: /option a/i });
    expect(option).toHaveTextContent("First");
    expect(
      option.querySelector("[data-slot='select-item-text']"),
    ).not.toHaveTextContent("First");
  });
});

describe("Select DOM attributes reach the trigger", () => {
  const defaultItems = [
    { value: "a", label: "Option A" },
    { value: "b", label: "Option B" },
  ];

  it("names the trigger from a top-level aria-label", () => {
    render(<Select items={defaultItems} aria-label="Die 1" />);
    expect(screen.getByRole("combobox")).toHaveAccessibleName("Die 1");
  });

  it("tells two selects under one shared label apart", () => {
    render(
      <>
        <Select items={defaultItems} aria-label="Die 1" />
        <Select items={defaultItems} aria-label="Die 2" />
      </>,
    );

    const [first, second] = screen.getAllByRole("combobox");
    expect(first).toHaveAccessibleName("Die 1");
    expect(second).toHaveAccessibleName("Die 2");
  });

  it("puts a data-* hook on the trigger", () => {
    render(<Select items={defaultItems} data-testid="die-1" />);
    expect(screen.getByTestId("die-1")).toHaveAttribute(
      "data-slot",
      "select-trigger",
    );
  });

  it("lets a top-level attribute win over the same key in TriggerProps", () => {
    render(
      <Select
        items={defaultItems}
        aria-label="Outer"
        TriggerProps={{ "aria-label": "Inner" }}
      />,
    );
    expect(screen.getByRole("combobox")).toHaveAccessibleName("Outer");
  });

  it("still names the trigger from TriggerProps when the top level leaves it unset", () => {
    render(
      <Select items={defaultItems} TriggerProps={{ "aria-label": "Inner" }} />,
    );
    expect(screen.getByRole("combobox")).toHaveAccessibleName("Inner");
  });

  /* A forwarding wrapper passes an unset attribute as `undefined`. */
  it("keeps the TriggerProps name when the top-level attribute is undefined", () => {
    render(
      <Select
        items={defaultItems}
        aria-label={undefined}
        TriggerProps={{ "aria-label": "Inner" }}
      />,
    );
    expect(screen.getByRole("combobox")).toHaveAccessibleName("Inner");
  });

  it("still routes Root's own props to Root", () => {
    render(<Select items={defaultItems} defaultValue="b" aria-label="Die 1" />);
    expect(screen.getByText("Option B")).toBeInTheDocument();
  });
});

describe("Select backdrop", () => {
  const items = [
    { value: "a", label: "Option A" },
    { value: "b", label: "Option B" },
  ];

  it("renders no backdrop while closed", () => {
    render(<Select items={items} />);
    expect(
      document.querySelector('[data-slot="select-backdrop"]'),
    ).not.toBeInTheDocument();
  });

  it("dims the page by default when opened", async () => {
    const user = userEvent.setup();
    render(<Select items={items} />);

    await user.click(screen.getByRole("combobox"));

    expect(
      document.querySelector('[data-slot="select-backdrop"]'),
    ).toBeInTheDocument();
  });

  it("omits the backdrop when opted out", async () => {
    const user = userEvent.setup();
    render(<Select items={items} backdrop={false} />);

    await user.click(screen.getByRole("combobox"));

    // The popup still opens — only the dimming is gone.
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    expect(
      document.querySelector('[data-slot="select-backdrop"]'),
    ).not.toBeInTheDocument();
  });

  it("forwards BackdropProps to the backdrop element", async () => {
    const user = userEvent.setup();
    render(
      <Select
        items={items}
        BackdropProps={{ "data-testid": "dim" } as never}
      />,
    );

    await user.click(screen.getByRole("combobox"));

    expect(screen.getByTestId("dim")).toHaveAttribute(
      "data-slot",
      "select-backdrop",
    );
  });
});

describe("Select popup layout props", () => {
  const items = [
    { value: "a", label: "Option A" },
    { value: "b", label: "Option B" },
  ];

  const popup = () =>
    document.querySelector<HTMLElement>("[data-slot='select-popup']");

  it("keeps the popup's rows flush by default", async () => {
    const user = userEvent.setup();
    render(<Select items={items} label="Pick" />);

    await user.click(screen.getByRole("combobox"));

    expect(popup()).toHaveAttribute("data-ui-gap", "0");
    expect(popup()).toHaveAttribute("data-ui-w", "full");
  });

  it("fills the list and its rows with w", async () => {
    const user = userEvent.setup();
    render(<Select items={items} label="Pick" />);

    await user.click(screen.getByRole("combobox"));

    const list = document.querySelector("[data-slot='select-list']");
    expect(list).toHaveAttribute("data-ui-w", "full");
    const row = screen
      .getByRole("option", { name: "Option A" })
      .querySelector("[data-slot='list-item']");
    expect(row).toHaveAttribute("data-ui-w", "full");
  });

  /*
   * Base UI merges the render element's own props over the part's, so a
   * default written as a literal on the `Card` would beat these.
   */
  it("forwards layout props from PopupProps to the popup Card", async () => {
    const user = userEvent.setup();
    render(
      <Select items={items} label="Pick" PopupProps={{ gap: 2, w: null }} />,
    );

    await user.click(screen.getByRole("combobox"));

    expect(popup()).toHaveAttribute("data-ui-gap", "2");
    expect(popup()).not.toHaveAttribute("data-ui-w");
  });

  it('fills the trigger with w="full", and leaves it unset by default', () => {
    const { rerender } = render(<Select items={items} label="Pick" />);
    expect(screen.getByRole("combobox")).not.toHaveAttribute("data-ui-w");

    rerender(<Select items={items} label="Pick" w="full" />);
    expect(screen.getByRole("combobox")).toHaveAttribute("data-ui-w", "full");
  });
});

/*
 * A part's `className` is a string, merged with its own module class. Its
 * state is styled through the `data-*` attributes Base UI sets.
 */
describe("Select className", () => {
  const items = [
    { value: "a", label: "Option A" },
    { value: "b", label: "Option B" },
  ];

  it("merges a caller's className on the trigger with its own class and marks its state", async () => {
    const user = userEvent.setup();
    render(
      <Select
        items={items}
        TriggerProps={{
          className: "caller",
        }}
      />,
    );

    const trigger = document.querySelector("[data-slot='select-trigger']");
    expect(trigger).toHaveClass("caller", inputStyles["input"]);
    expect(trigger).not.toHaveAttribute("data-popup-open");

    await user.click(screen.getByRole("combobox"));
    expect(trigger).toHaveClass("caller", inputStyles["input"]);
    expect(trigger).toHaveAttribute("data-popup-open");
  });

  it("merges a caller's className on the value with its own class and marks its state", () => {
    render(
      <Select
        items={items}
        placeholder="Pick one"
        ValueProps={{
          className: "caller",
        }}
      />,
    );

    const value = document.querySelector("[data-slot='select-value']");
    expect(value).toHaveClass("caller", styles["select-value"]);
    expect(value).toHaveAttribute("data-placeholder");
  });

  it("merges a caller's className on the icon with its own class and marks its state", async () => {
    const user = userEvent.setup();
    render(
      <Select
        items={items}
        IconProps={{
          className: "caller",
        }}
      />,
    );

    await user.click(screen.getByRole("combobox"));

    const icon = document.querySelector("[data-slot='select-icon']");
    expect(icon).toHaveClass("caller", styles["select-icon"]);
    expect(icon).toHaveAttribute("data-popup-open");
  });

  it("merges a caller's className on the positioner with its own class and marks its state", async () => {
    const user = userEvent.setup();
    render(
      <Select
        items={items}
        PositionerProps={{
          className: "caller",
        }}
      />,
    );

    await user.click(screen.getByRole("combobox"));

    const positioner = document.querySelector(
      "[data-slot='select-positioner']",
    );
    expect(positioner).toHaveClass("caller", styles["select-positioner"]);
    expect(positioner).toHaveAttribute("data-open");
  });

  it("merges a caller's className on the popup with its own class and marks its state", async () => {
    const user = userEvent.setup();
    render(
      <Select
        items={items}
        PopupProps={{
          className: "caller",
        }}
      />,
    );

    await user.click(screen.getByRole("combobox"));

    const popup = document.querySelector("[data-slot='select-popup']");
    expect(popup).toHaveClass("caller", popupLayerStyles["popup-layer-popup"]);
    expect(popup).toHaveAttribute("data-open");
  });

  it("merges a caller's className on the backdrop with its own class and marks its state", async () => {
    const user = userEvent.setup();
    render(
      <Select
        items={items}
        BackdropProps={{
          className: "caller",
        }}
      />,
    );

    await user.click(screen.getByRole("combobox"));

    const backdrop = document.querySelector("[data-slot='select-backdrop']");
    expect(backdrop).toHaveClass("caller", styles["select-backdrop"]);
    expect(backdrop).toHaveAttribute("data-open");
  });
});

/*
 * Base UI's `itemToStringLabel` formats the trigger's text from the value and
 * wins over the item labels. The trigger used to format its own text from a
 * label map, so the prop reached Root but never the trigger.
 */
describe("Select itemToStringLabel", () => {
  const items: SelectItemProps[] = [
    { value: "a", label: "Option A" },
    { value: "b", label: "Option B" },
  ];
  const itemToStringLabel = (value: string) => `Code ${value.toUpperCase()}`;

  it("formats the trigger's text from the value", () => {
    render(
      <Select
        items={items}
        defaultValue="a"
        itemToStringLabel={itemToStringLabel}
      />,
    );

    const trigger = screen.getByRole("combobox");
    expect(trigger).toHaveTextContent("Code A");
    expect(trigger).not.toHaveTextContent("Option A");
  });

  it("formats each value of a multiple selection", () => {
    render(
      <Select
        multiple
        items={items}
        defaultValue={["a", "b"]}
        itemToStringLabel={itemToStringLabel}
      />,
    );

    expect(screen.getByRole("combobox")).toHaveTextContent("Code A, Code B");
  });

  it("formats a composed select's trigger too", () => {
    render(
      <Select
        placeholder="Pick one"
        defaultValue="b"
        itemToStringLabel={itemToStringLabel}
      >
        <SelectItem value="a" label="Option A" />
        <SelectItem value="b" label="Option B" />
      </Select>,
    );

    expect(screen.getByRole("combobox")).toHaveTextContent("Code B");
  });

  it("leaves the rows on their own labels", async () => {
    const user = userEvent.setup();
    render(
      <Select
        items={items}
        placeholder="Pick one"
        itemToStringLabel={itemToStringLabel}
      />,
    );

    await user.click(screen.getByRole("combobox"));

    expect(
      screen.getByRole("option", { name: /option a/i }),
    ).toBeInTheDocument();
  });

  it("still shows the placeholder with nothing selected", () => {
    render(
      <Select
        items={items}
        placeholder="Pick one"
        itemToStringLabel={itemToStringLabel}
      />,
    );

    expect(screen.getByRole("combobox")).toHaveTextContent("Pick one");
  });
});

/*
 * `SelectItem` used to take only `value`/`label`/`disabled` plus its own
 * additions, so Base UI's Item props were rejected or dropped, and `value` was
 * a string whatever `Select`'s `Value` was.
 */
describe("SelectItem mirrors Base UI's Item", () => {
  it("merges a className with its own", async () => {
    const user = userEvent.setup();
    render(
      <Select placeholder="Pick one">
        <SelectItem value="a" label="Option A" className="custom" />
      </Select>,
    );

    await user.click(screen.getByRole("combobox"));

    const option = screen.getByRole("option", { name: /option a/i });
    expect(option).toHaveClass("custom");
    expect(option).toHaveClass(styles["select-item"]);
  });

  /* `className` is a string, so an item's state is styled through the
     `data-*` attributes Base UI sets rather than a function of that state. */
  it("marks a disabled item with data-disabled", async () => {
    const user = userEvent.setup();
    render(
      <Select placeholder="Pick one">
        <SelectItem value="a" label="Option A" className="caller" />
        <SelectItem value="b" label="Option B" disabled className="caller" />
      </Select>,
    );

    await user.click(screen.getByRole("combobox"));

    const option = screen.getByRole("option", { name: /option a/i });
    expect(option).toHaveClass("caller", styles["select-item"]);
    expect(option).not.toHaveAttribute("data-disabled");

    const disabled = screen.getByRole("option", { name: /option b/i });
    expect(disabled).toHaveClass("caller", styles["select-item"]);
    expect(disabled).toHaveAttribute("data-disabled");
  });

  it("forwards a ref to the item element", async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLDivElement>();
    render(
      <Select placeholder="Pick one">
        <SelectItem value="a" label="Option A" ref={ref} />
      </Select>,
    );

    await user.click(screen.getByRole("combobox"));

    expect(ref.current).toBe(screen.getByRole("option", { name: /option a/i }));
  });

  it("calls an onClick handler", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Select placeholder="Pick one">
        <SelectItem value="a" label="Option A" onClick={onClick} />
      </Select>,
    );

    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: /option a/i }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("passes data attributes through", async () => {
    const user = userEvent.setup();
    render(
      <Select placeholder="Pick one">
        <SelectItem value="a" label="Option A" data-testid="row-a" />
      </Select>,
    );

    await user.click(screen.getByRole("combobox"));

    expect(screen.getByTestId("row-a")).toHaveAttribute(
      "data-slot",
      "select-item",
    );
  });

  it("forwards Base UI props set on an items entry", async () => {
    const user = userEvent.setup();
    render(
      <Select
        placeholder="Pick one"
        items={[{ value: "a", label: "Option A", className: "from-items" }]}
      />,
    );

    await user.click(screen.getByRole("combobox"));

    expect(screen.getByRole("option", { name: /option a/i })).toHaveClass(
      "from-items",
    );
  });
});

describe("Select with a non-string Value", () => {
  const items: SelectItemProps<number>[] = [
    { value: 1, label: "One" },
    { value: 2, label: "Two" },
  ];

  it("selects a number and reports it unchanged", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Select<number>
        items={items}
        placeholder="Pick one"
        onValueChange={onValueChange}
      />,
    );

    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: /two/i }));

    expect(onValueChange).toHaveBeenCalledWith(2, expect.anything());
    expect(screen.getByRole("combobox")).toHaveTextContent("Two");
  });

  it("resolves the trigger's label from a composed number item", () => {
    render(
      <Select<number> defaultValue={2}>
        <SelectItem value={1} label="One" />
        <SelectItem value={2} label="Two" />
      </Select>,
    );

    expect(screen.getByRole("combobox")).toHaveTextContent("Two");
  });

  /* Base UI resolves an object value's trigger text from the value itself, not
     by finding it in `items`, so it takes `itemToStringLabel`, as in Base UI. */
  it("selects an object value", async () => {
    type Currency = { code: string; name: string };
    const usd: Currency = { code: "USD", name: "US Dollar" };
    const eur: Currency = { code: "EUR", name: "Euro" };
    const onValueChange = vi.fn();
    const user = userEvent.setup();
    render(
      <Select<Currency>
        placeholder="Pick one"
        items={[
          { value: usd, label: "US Dollar" },
          { value: eur, label: "Euro" },
        ]}
        onValueChange={onValueChange}
        itemToStringLabel={(currency) => currency.name}
        itemToStringValue={(currency) => currency.code}
      />,
    );

    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: /euro/i }));

    expect(onValueChange).toHaveBeenCalledWith(eur, expect.anything());
    expect(screen.getByRole("combobox")).toHaveTextContent("Euro");
  });

  it("accepts a readonly items list", () => {
    const constItems = [
      { value: "a", label: "Option A" },
      { value: "b", label: "Option B" },
    ] as const;
    render(<Select items={constItems} defaultValue="b" />);

    expect(screen.getByRole("combobox")).toHaveTextContent("Option B");
  });

  it("types items and SelectItem by the select's Value", () => {
    expectTypeOf<SelectProps<number>["items"]>().toEqualTypeOf<
      readonly Omit<SelectItemProps<number>, "key">[] | undefined
    >();
    expectTypeOf<SelectItemProps<number>["value"]>().toEqualTypeOf<number>();
    expectTypeOf<SelectItemProps["value"]>().toEqualTypeOf<string>();

    // @ts-expect-error a string value is not a `Select<number>` item
    const wrong: SelectProps<number>["items"] = [{ value: "1", label: "One" }];
    void wrong;
  });
});

describe("Select RootProps precedence", () => {
  const items = [
    { value: "a", label: "Option A" },
    { value: "b", label: "Option B" },
  ];
  const submit = (container: HTMLElement, name: string) =>
    new FormData(container.querySelector("form") as HTMLFormElement).getAll(
      name,
    );

  it("lets a top-level prop win over the same key in RootProps", () => {
    const { container } = render(
      <form>
        <Select
          items={items}
          name="pick"
          defaultValue="a"
          RootProps={{ defaultValue: "b" }}
        />
      </form>,
    );
    expect(submit(container, "pick")).toEqual(["a"]);
  });

  it("still applies a RootProps key the top level leaves unset", () => {
    const { container } = render(
      <form>
        <Select items={items} name="pick" RootProps={{ defaultValue: "b" }} />
      </form>,
    );
    expect(submit(container, "pick")).toEqual(["b"]);
  });

  it("keeps RootProps.items over labels collected from composed children", () => {
    render(
      <Select
        name="pick"
        RootProps={{
          defaultValue: "a",
          items: [{ value: "a", label: "From RootProps" }],
        }}
      >
        <SelectItem value="a" label="From children" />
      </Select>,
    );
    expect(screen.getByRole("combobox")).toHaveTextContent("From RootProps");
  });

  it("reads RootProps.multiple when the top level leaves multiple unset", () => {
    const { container } = render(
      <form>
        <Select items={items} name="pick" RootProps={{ multiple: true }} />
      </form>,
    );
    // Multiple mode starts empty instead of picking the first item.
    expect(submit(container, "pick")).toEqual([]);
  });

  it("marks the label from RootProps.required", () => {
    const { container } = render(
      <Select items={items} label="Pick" RootProps={{ required: true }} />,
    );
    expect(
      container.querySelector("[data-slot='field-label'][data-required]"),
    ).not.toBeNull();
  });
});

describe("Select FieldProps", () => {
  it("reaches the field around it", () => {
    const { container } = render(
      <Select FieldProps={{ className: "outer", mt: 2 }} />,
    );
    const field = container.querySelector("[data-slot='field-root']");
    expect(field).toHaveClass("outer");
    expect(field).toHaveAttribute("data-ui-mt", "2");
  });

  /* The cast stands in for untyped code, which the slot type cannot stop. */
  it("lets a top-level w win over one in the slot", () => {
    const { container } = render(
      <Select w={200} FieldProps={{ w: "full" } as never} />,
    );
    expect(container.querySelector("[data-slot='field-root']")).toHaveAttribute(
      "data-ui-w",
      "200",
    );
  });

  /* The cast stands in for untyped code, which the slot type cannot stop. */
  it("lets a top-level label win over one in the slot", () => {
    render(<Select label="Top" FieldProps={{ label: "Slot" } as never} />);
    expect(screen.getByText("Top")).toBeInTheDocument();
    expect(screen.queryByText("Slot")).not.toBeInTheDocument();
  });

  /* Type-level only: `pnpm typecheck` fails if a directive goes unused. */
  it("rejects FieldProps the control owns", () => {
    void (
      <Select
        // @ts-expect-error -- `label` is set on Select itself
        FieldProps={{ label: "Other" }}
      />
    );
    void (
      <Select
        // @ts-expect-error -- `name` is set on Select itself
        FieldProps={{ name: "other" }}
      />
    );
    void (
      <Select
        // @ts-expect-error -- `required` is set on Select itself
        FieldProps={{ required: true }}
      />
    );
    void (
      <Select
        // @ts-expect-error -- `disabled` is set on Select itself
        FieldProps={{ disabled: true }}
      />
    );
    void (
      <Select
        // @ts-expect-error -- `size` is set on Select itself
        FieldProps={{ size: "small" }}
      />
    );
    void (
      <Select
        // @ts-expect-error -- `w` is set on Select itself
        FieldProps={{ w: "full" }}
      />
    );
  });
});

/*
 * Each slot leaves out the keys Select sets on that part itself. The casts in
 * the precedence tests stand in for untyped code, which the slot type cannot
 * stop: the top-level value still wins at runtime.
 */
describe("Select trigger slots", () => {
  const items = [
    { value: "a", label: "Option A" },
    { value: "b", label: "Option B" },
  ];

  it("renders a before and after of 0", () => {
    render(<Select items={items} before={0} after={0} />);
    const trigger = screen.getByRole("combobox");
    expect(
      trigger.querySelector("[data-slot='select-before']"),
    ).toHaveTextContent("0");
    expect(
      trigger.querySelector("[data-slot='select-after']"),
    ).toHaveTextContent("0");
    expect(trigger).toHaveClass(styles["select-trigger-slots"]);
  });

  it("draws no slot for an empty array", () => {
    render(<Select items={items} before={[]} />);
    const trigger = screen.getByRole("combobox");
    expect(
      trigger.querySelector("[data-slot='select-before']"),
    ).not.toBeInTheDocument();
    expect(trigger).not.toHaveClass(styles["select-trigger-slots"]);
  });
});

describe("Select TriggerProps", () => {
  const items = [
    { value: "a", label: "Option A" },
    { value: "b", label: "Option B" },
  ];

  it("reaches the trigger", () => {
    render(
      <Select
        items={items}
        TriggerProps={{ id: "pick", "aria-describedby": "hint" }}
      />,
    );
    const trigger = screen.getByRole("combobox");
    expect(trigger).toHaveAttribute("data-slot", "select-trigger");
    expect(trigger).toHaveAttribute("id", "pick");
    expect(trigger).toHaveAttribute("aria-describedby", "hint");
  });

  it("forwards a ref to the trigger", () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Select items={items} TriggerProps={{ ref }} />);
    expect(ref.current).toBe(screen.getByRole("combobox"));
  });

  it("lets top-level values win over the same keys in the slot", () => {
    render(
      <Select
        items={items}
        before="Top"
        color="blue"
        TriggerProps={{ before: "Slot", color: "red" } as SelectTriggerProps}
      />,
    );
    const trigger = screen.getByRole("combobox");
    expect(trigger).toHaveTextContent("Top");
    expect(trigger).not.toHaveTextContent("Slot");
    expect(trigger).toHaveClass("palette-blue");
    expect(trigger).not.toHaveClass("palette-red");
  });

  /* A behaviour pin, not a precedence test: JSX children follow every spread,
     so a slot `children` never won. The `@ts-expect-error` below is the guard
     that matters. */
  it("renders the value and the icon whatever the slot passes as children", () => {
    render(
      <Select
        items={items}
        defaultValue="b"
        TriggerProps={{ children: "Slot" } as SelectTriggerProps}
      />,
    );
    const trigger = screen.getByRole("combobox");
    expect(trigger).toHaveTextContent("Option B");
    expect(
      trigger.querySelector("[data-slot='select-icon']"),
    ).toBeInTheDocument();
  });

  /* Type-level only: `pnpm typecheck` fails if a directive goes unused. */
  it("rejects TriggerProps the control owns", () => {
    // @ts-expect-error -- `size` is set on Select itself
    void (<Select TriggerProps={{ size: "small" }} />);
    // @ts-expect-error -- `w` is set on Select itself
    void (<Select TriggerProps={{ w: "full" }} />);
    // @ts-expect-error -- `variant` is set on Select itself
    void (<Select TriggerProps={{ variant: "ghost" }} />);
    // @ts-expect-error -- `color` is set on Select itself
    void (<Select TriggerProps={{ color: "blue" }} />);
    // @ts-expect-error -- `before` is set on Select itself
    void (<Select TriggerProps={{ before: "Before" }} />);
    // @ts-expect-error -- `after` is set on Select itself
    void (<Select TriggerProps={{ after: "After" }} />);
    // @ts-expect-error -- Select renders the trigger's value and icon itself
    void (<Select TriggerProps={{ children: "Other" }} />);
  });
});

describe("Select ValueProps", () => {
  const items = [
    { value: "a", label: "Option A" },
    { value: "b", label: "Option B" },
  ];

  it("reaches the value", () => {
    const { container } = render(
      <Select
        items={items}
        placeholder="Pick one"
        ValueProps={{ id: "picked" }}
      />,
    );
    expect(
      container.querySelector("[data-slot='select-value']"),
    ).toHaveAttribute("id", "picked");
  });

  it("lets a top-level placeholder win over one in the slot", () => {
    render(
      <Select
        items={items}
        placeholder="Top"
        ValueProps={{ placeholder: "Slot" } as SelectValueProps}
      />,
    );
    const trigger = screen.getByRole("combobox");
    expect(trigger).toHaveTextContent("Top");
    expect(trigger).not.toHaveTextContent("Slot");
  });

  /* Type-level only: `pnpm typecheck` fails if a directive goes unused. */
  it("rejects ValueProps the control owns", () => {
    // @ts-expect-error -- `size` is set on Select itself
    void (<Select ValueProps={{ size: "small" }} />);
    // @ts-expect-error -- `placeholder` is set on Select itself
    void (<Select ValueProps={{ placeholder: "Other" }} />);
  });
});

describe("Select PopupProps", () => {
  const items = [
    { value: "a", label: "Option A" },
    { value: "b", label: "Option B" },
  ];

  it("reaches the popup", async () => {
    const user = userEvent.setup();
    render(<Select items={items} PopupProps={{ "aria-label": "Options" }} />);

    await user.click(screen.getByRole("combobox"));

    expect(
      document.querySelector("[data-slot='select-popup']"),
    ).toHaveAttribute("aria-label", "Options");
  });

  it("lets a top-level color win over one in the slot", async () => {
    const user = userEvent.setup();
    render(
      <Select
        items={items}
        color="blue"
        PopupProps={{ color: "red" } as SelectPopupProps}
      />,
    );

    await user.click(screen.getByRole("combobox"));

    const popup = document.querySelector("[data-slot='select-popup']");
    expect(popup).toHaveClass("palette-blue");
    expect(popup).not.toHaveClass("palette-red");
  });

  it("keeps a color in the slot when the top level sets none", async () => {
    const user = userEvent.setup();
    render(
      <Select
        items={items}
        PopupProps={{ color: "red" } as SelectPopupProps}
      />,
    );

    await user.click(screen.getByRole("combobox"));

    expect(document.querySelector("[data-slot='select-popup']")).toHaveClass(
      "palette-red",
    );
  });

  /* Type-level only: `pnpm typecheck` fails if a directive goes unused. */
  it("rejects PopupProps the control owns", () => {
    // @ts-expect-error -- `color` is set on Select itself
    void (<Select PopupProps={{ color: "blue" }} />);
    // @ts-expect-error -- Select renders the popup's list itself
    void (<Select PopupProps={{ children: "Other" }} />);
  });
});

describe("Select ListProps", () => {
  const items = [
    { value: "a", label: "Option A" },
    { value: "b", label: "Option B" },
  ];

  it("reaches the list", async () => {
    const user = userEvent.setup();
    render(<Select items={items} ListProps={{ id: "options" }} />);

    await user.click(screen.getByRole("combobox"));

    expect(document.querySelector("[data-slot='select-list']")).toHaveAttribute(
      "id",
      "options",
    );
  });

  /* Type-level only: `pnpm typecheck` fails if a directive goes unused. */
  it("rejects ListProps the control owns", () => {
    // @ts-expect-error -- Select renders the rows itself
    void (<Select ListProps={{ children: "Other" }} />);
  });
});

describe("Select names its listbox", () => {
  const items = [
    { value: "apple", label: "Apple" },
    { value: "pear", label: "Pear" },
  ];

  it("points the listbox at the Field's label", () => {
    render(<Select label="Fruit" items={items} defaultOpen />);

    const listbox = screen.getByRole("listbox", { name: "Fruit" });
    const label = screen.getByText("Fruit");

    expect(label.id).not.toBe("");
    expect(listbox).toHaveAttribute("aria-labelledby", label.id);
  });

  it("keeps a label id passed through FieldProps", () => {
    render(
      <Select
        label="Fruit"
        items={items}
        defaultOpen
        FieldProps={{ LabelProps: { id: "fruit-label" } }}
      />,
    );

    expect(screen.getByText("Fruit")).toHaveAttribute("id", "fruit-label");
    expect(screen.getByRole("listbox", { name: "Fruit" })).toHaveAttribute(
      "aria-labelledby",
      "fruit-label",
    );
  });

  it("takes the trigger's aria-label when no label renders", () => {
    render(<Select aria-label="Fruit" items={items} defaultOpen />);

    expect(screen.getByRole("listbox", { name: "Fruit" })).toHaveAttribute(
      "aria-label",
      "Fruit",
    );
  });

  it("takes an aria-label passed through TriggerProps", () => {
    render(
      <Select
        TriggerProps={{ "aria-label": "Fruit" }}
        items={items}
        defaultOpen
      />,
    );

    expect(screen.getByRole("listbox", { name: "Fruit" })).toBeInTheDocument();
  });

  it("takes the trigger's aria-labelledby when no label renders", () => {
    render(
      <>
        <span id="external-fruit">Fruit</span>
        <Select aria-labelledby="external-fruit" items={items} defaultOpen />
      </>,
    );

    expect(screen.getByRole("listbox", { name: "Fruit" })).toHaveAttribute(
      "aria-labelledby",
      "external-fruit",
    );
  });

  it("lets ListProps' aria-label override the label", () => {
    render(
      <Select
        label="Fruit"
        items={items}
        defaultOpen
        ListProps={{ "aria-label": "Fruit options" }}
      />,
    );

    const listbox = screen.getByRole("listbox", { name: "Fruit options" });
    expect(listbox).not.toHaveAttribute("aria-labelledby");
  });

  it("lets ListProps' aria-label override the trigger's name", () => {
    render(
      <Select
        aria-label="Fruit"
        items={items}
        defaultOpen
        ListProps={{ "aria-label": "Fruit options" }}
      />,
    );

    const listbox = screen.getByRole("listbox", { name: "Fruit options" });
    expect(listbox).not.toHaveAttribute("aria-labelledby");
  });
});

describe("Select width", () => {
  it('stretches the field root and the trigger with w="full"', () => {
    const { container } = render(
      <Select label="Fruit" w="full" items={[{ value: "a", label: "A" }]} />,
    );
    expect(container.querySelector("[data-slot='field-root']")).toHaveAttribute(
      "data-ui-w",
      "full",
    );
    expect(screen.getByRole("combobox")).toHaveAttribute("data-ui-w", "full");
  });

  it("leaves the field root at its own width without w", () => {
    const { container } = render(
      <Select label="Fruit" items={[{ value: "a", label: "A" }]} />,
    );
    expect(
      container.querySelector("[data-slot='field-root']"),
    ).not.toHaveAttribute("data-ui-w");
  });
});

describe("Select item indicator", () => {
  const items = [
    { value: "apple", label: "Apple" },
    { value: "pear", label: "Pear" },
  ];

  /* Base UI's indicator ships a `✔️` child by default; the check icon
     replaces it rather than wrapping it. */
  it("leaves a selected row's text as its label only", async () => {
    render(<Select aria-label="Fruit" items={items} defaultOpen />);

    const selected = await screen.findByRole("option", { name: "Apple" });
    expect(selected).toHaveAttribute("data-selected");
    expect(selected).toHaveTextContent(/^Apple$/);
  });

  /* An indicator that mounts only on selection would widen the row it lands
     in, and with it the popup, as rows are checked. */
  it("keeps the indicator mounted on every row", async () => {
    render(<Select aria-label="Fruit" items={items} multiple defaultOpen />);

    const options = await screen.findAllByRole("option");
    for (const option of options) {
      expect(option).not.toHaveAttribute("data-selected");
      expect(
        option.querySelector("[data-slot='select-item-indicator']"),
      ).toBeInTheDocument();
    }
  });

  const indicator = async (name: string) =>
    (await screen.findByRole("option", { name })).querySelector(
      "[data-slot='select-item-indicator']",
    ) as Element;

  /* Every row mounts its check, so the CSS alone keeps it off the rows that
     are not picked. */
  it("shows only the selected row's check", async () => {
    render(
      <Select
        aria-label="Fruit"
        items={items}
        defaultValue="pear"
        defaultOpen
      />,
    );

    const selected = await indicator("Pear");
    const unselected = await indicator("Apple");

    expect(selected).toHaveAttribute("data-selected");
    expect(getComputedStyle(selected).visibility).not.toBe("hidden");
    expect(unselected).not.toHaveAttribute("data-selected");
    expect(getComputedStyle(unselected).visibility).toBe("hidden");
  });

  it("keeps the same indicator mounted as a row is checked and unchecked", async () => {
    const user = userEvent.setup();
    render(<Select aria-label="Fruit" items={items} multiple defaultOpen />);

    const before = await indicator("Apple");
    expect(getComputedStyle(before).visibility).toBe("hidden");

    await user.click(await screen.findByRole("option", { name: "Apple" }));
    const checked = await indicator("Apple");
    expect(checked).toBe(before);
    expect(checked).toHaveAttribute("data-selected");
    expect(getComputedStyle(checked).visibility).not.toBe("hidden");

    await user.click(await screen.findByRole("option", { name: "Apple" }));
    const unchecked = await indicator("Apple");
    expect(unchecked).toBe(before);
    expect(unchecked).not.toHaveAttribute("data-selected");
    expect(getComputedStyle(unchecked).visibility).toBe("hidden");
  });
});
