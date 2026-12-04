import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, it, expect, vi } from "vitest";

import { Form } from "../form/form";
import { Checkbox } from "./checkbox";
import type { CheckboxIndicatorProps, CheckboxProps } from "./checkbox.types";

import fieldStyles from "../field/field.module.css";
import styles from "./checkbox.module.css";
import css from "./checkbox.module.css?raw";

describe("Checkbox", () => {
  it("renders a checkbox element", () => {
    render(<Checkbox />);
    expect(screen.getByRole("checkbox")).toBeInTheDocument();
  });

  it("renders with data-slot attribute", () => {
    render(<Checkbox />);
    expect(screen.getByRole("checkbox")).toHaveAttribute(
      "data-slot",
      "checkbox",
    );
  });

  it("renders with a label", () => {
    render(<Checkbox label="Accept terms" />);
    expect(screen.getByText("Accept terms")).toBeInTheDocument();
  });

  it("renders with a description", () => {
    render(<Checkbox label="Newsletter" description="Weekly updates" />);
    expect(screen.getByText("Weekly updates")).toBeInTheDocument();
  });

  it("can be toggled by clicking", async () => {
    const user = userEvent.setup();
    render(<Checkbox />);

    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).toHaveAttribute("data-unchecked");

    await user.click(checkbox);
    expect(checkbox).toHaveAttribute("data-checked");

    await user.click(checkbox);
    expect(checkbox).toHaveAttribute("data-unchecked");
  });

  it("supports controlled checked state", async () => {
    const handleChange = vi.fn();

    const ControlledCheckbox = () => {
      const [checked, setChecked] = useState(false);
      return (
        <Checkbox
          checked={checked}
          onCheckedChange={(value) => {
            setChecked(value);
            handleChange(value);
          }}
        />
      );
    };

    const user = userEvent.setup();
    render(<ControlledCheckbox />);

    const checkbox = screen.getByRole("checkbox");
    await user.click(checkbox);

    expect(handleChange).toHaveBeenCalledWith(true);
    expect(checkbox).toHaveAttribute("data-checked");
  });

  it("supports defaultChecked for uncontrolled usage", () => {
    render(<Checkbox defaultChecked />);
    expect(screen.getByRole("checkbox")).toHaveAttribute("data-checked");
  });
});

describe("Checkbox field row scoping", () => {
  it("renders the control inside the field row, not before it", () => {
    const { container } = render(<Checkbox label="Accept terms" />);
    const row = container.querySelector("[data-slot='field-row']");
    expect(row).toBeInTheDocument();
    expect(row).toContainElement(screen.getByRole("checkbox"));
  });

  it("associates the label with its own control", () => {
    render(<Checkbox label="Accept terms" />);
    expect(screen.getAllByLabelText("Accept terms")).toContain(
      screen.getByRole("checkbox"),
    );
  });

  it("renders no row presentation when there is no label or description", () => {
    const { container } = render(<Checkbox />);
    const row = container.querySelector("[data-slot='field-row']");
    expect(row?.className).toMatch(/field-row-bare/);
  });
});

describe("Checkbox invalid treatment", () => {
  it("adopts the shared invalid composition", () => {
    render(<Checkbox />);
    expect(screen.getByRole("checkbox").className).toMatch(/composes-invalid/);
  });
});

describe("Checkbox surface", () => {
  /* The unchecked box paints the same fill, hover and focus ring as Input and
     Select's trigger, rather than a private copy of them. */
  it("wears the shared field surface, matching Input", () => {
    render(<Checkbox />);
    expect(screen.getByRole("checkbox").className).toMatch(
      /composes-field-surface(\s|$)/,
    );
  });
});

describe("Checkbox native button", () => {
  /* The root renders a real `<button>` through `Group`, so Base UI has to be
     told it is native. Left at its default it layers non-native button
     semantics over the real one and warns in development. */
  it("renders a native button that cannot submit a form", () => {
    render(<Checkbox />);
    const box = screen.getByRole("checkbox");

    expect(box.tagName).toBe("BUTTON");
    expect(box).toHaveAttribute("type", "button");
  });

  it("disables natively rather than through aria-disabled", () => {
    render(<Checkbox disabled />);
    const box = screen.getByRole("checkbox");

    expect(box).toHaveAttribute("disabled");
    expect(box).not.toHaveAttribute("aria-disabled");
  });
});

describe("Checkbox size variant", () => {
  const rowClassName = (container: HTMLElement) =>
    container.querySelector("[data-slot='field-row']")?.className ?? "";

  it.each(["xsmall", "small", "medium", "large"] as const)(
    "paints the %s control tier on the box",
    (size) => {
      render(<Checkbox size={size} />);
      expect(screen.getByRole("checkbox").className).toContain(`size-${size}`);
    },
  );

  it("falls back to the medium tier, matching Input", () => {
    render(<Checkbox />);
    expect(screen.getByRole("checkbox").className).toContain("size-medium");
  });

  it("applies one tier at a time", () => {
    render(<Checkbox size="large" />);
    expect(screen.getByRole("checkbox").className).not.toContain("size-small");
    expect(screen.getByRole("checkbox").className).not.toContain("size-medium");
  });

  it.each(["xsmall", "small", "medium", "large"] as const)(
    "carries the %s tier onto the row, which is what scales bordered padding",
    (size) => {
      const { container } = render(
        <Checkbox bordered size={size} label="Accept terms" />,
      );
      expect(rowClassName(container)).toContain(`row-size-${size}`);
    },
  );
});

describe("Checkbox form errors", () => {
  /*
   * The row leaves its `Field.Root` unnamed and lets Base UI fall back to the
   * name of the control registered against it, so a standalone box still
   * matches the form's error map. See `FieldRow`.
   */
  it("surfaces a form error published under its own name", () => {
    const { container } = render(
      <Form errors={{ terms: "You must accept the terms" }}>
        <Checkbox name="terms" label="I accept the terms" />
      </Form>,
    );

    const errors = container.querySelectorAll("[data-slot='field-error']");
    expect(errors).toHaveLength(1);
    expect(errors[0]).toHaveTextContent("You must accept the terms");
  });

  it("shows a form error in place of its description", () => {
    const { container } = render(
      <Form errors={{ terms: "You must accept the terms" }}>
        <Checkbox
          name="terms"
          label="I accept the terms"
          description="Read them first."
        />
      </Form>,
    );
    const [id] = (
      screen.getByRole("checkbox").getAttribute("aria-describedby") ?? ""
    ).split(" ");

    expect(screen.queryByText("Read them first.")).not.toBeInTheDocument();
    expect(
      container.querySelector("[data-slot='field-description']"),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("checkbox").getAttribute("aria-describedby")).toBe(
      id,
    );
    expect(document.getElementById(id)).toHaveTextContent(
      "You must accept the terms",
    );
  });

  it("leaves a box named for another field alone", () => {
    const { container } = render(
      <Form errors={{ other: "Something else went wrong" }}>
        <Checkbox name="terms" label="I accept the terms" />
      </Form>,
    );

    expect(
      container.querySelectorAll("[data-slot='field-error']"),
    ).toHaveLength(0);
  });
});

describe("Checkbox row disabled treatment", () => {
  it("reads disabled off the box, using the shared container composition", () => {
    const { container } = render(<Checkbox label="Accept terms" />);
    expect(
      container.querySelector("[data-slot='field-row']")?.className,
    ).toMatch(/composes-disabled-within/);
  });
});

describe("Checkbox color", () => {
  it("carries the palette hue and the fill treatment on the box", () => {
    render(<Checkbox color="blue" label="Ship it" />);

    const box = screen.getByRole("checkbox");

    expect(box).toHaveClass("palette-blue");
    expect(box.className).toMatch(/composes-control-fill-color/);
  });

  /* Without a hue the checked rules resolve through their shade fallbacks, so
     the treatment class must be absent rather than merely inert. */
  it("leaves the box on the shade scale with no color", () => {
    render(<Checkbox label="Ship it" />);
    expect(screen.getByRole("checkbox").className).not.toMatch(
      /composes-control-fill-color/,
    );
  });
});

/* A part's `className` is a string, merged with its own module class. Its
   state is styled through the `data-*` attributes Base UI sets. */
describe("Checkbox className", () => {
  it("merges a caller's className on the root with its own class and marks its state", () => {
    const { container } = render(
      <Checkbox defaultChecked className="caller" />,
    );
    const box = container.querySelector("[data-slot='checkbox']");

    expect(box).toHaveClass("caller", styles["checkbox"]);
    expect(box).toHaveAttribute("data-checked");
  });

  it("merges a caller's className on the indicator with its own class and marks its state", () => {
    const { container } = render(
      <Checkbox defaultChecked IndicatorProps={{ className: "caller" }} />,
    );
    const indicator = container.querySelector(
      "[data-slot='checkbox-indicator']",
    );

    expect(indicator).toHaveClass("caller", styles["checkbox-indicator"]);
    expect(indicator).toHaveAttribute("data-checked");
  });
});

/* `row-reverse` moves main-start to the right edge, so the default
   `justify-content` packs label and box together on the right of any row wider
   than its content (UI-321). The test DOM loads no CSS, so the rule is read
   off the module source. */
describe("Checkbox reversed", () => {
  it("puts the reversed class on the row", () => {
    const { container } = render(<Checkbox reversed label="Accept terms" />);
    expect(container.querySelector("[data-slot='field-row']")).toHaveClass(
      styles["toggle-reversed"],
    );
  });

  it("keeps the label at the start of a row wider than its content", () => {
    const rule = css.match(/\.toggle-reversed\s*\{([\s\S]*?)\}\s*\}/)?.[1];
    expect(rule).toMatch(/flex-direction: row-reverse;/);
    expect(rule).toMatch(
      /& > :is\(\[role="checkbox"\], \[role="radio"\], \[role="switch"\]\) \{\s*margin-inline-start: auto;/,
    );
    /* In server-rendered markup an error beside a lone label is a third flex
       item, which `space-between` would spread the label away from. */
    expect(rule).not.toMatch(/justify-content/);
  });

  it("renders the control as a direct child of the row, which the rule targets", () => {
    const { container } = render(
      <Form errors={{ terms: "Required" }}>
        <Checkbox reversed name="terms" label="Accept terms" />
      </Form>,
    );
    const row = container.querySelector("[data-slot='field-row']");
    expect(row?.querySelector(":scope > [role='checkbox']")).not.toBeNull();
    /* The label and the error stack together beside the control. */
    const label = row?.querySelector(":scope > * > [data-slot='field-label']");
    expect(label?.parentElement).toContainElement(
      row?.querySelector("[data-slot='field-error']") as HTMLElement,
    );
  });
});

/* A row with no label or description paints no frame, so the frame classes stay
   off it. The caller's class is not part of that frame and stays on. */
describe("Checkbox FieldProps className", () => {
  it("merges a FieldProps className with the row's own classes", () => {
    const { container } = render(
      <Checkbox
        bordered
        reversed
        label="Accept terms"
        FieldProps={{ className: "custom-row" }}
      />,
    );
    const row = container.querySelector("[data-slot='field-row']");

    expect(row).toHaveClass("custom-row");
    expect(row).toHaveClass(styles["checkbox-label"]);
    expect(row).toHaveClass(styles["toggle-bordered"]);
    expect(row).toHaveClass(styles["toggle-reversed"]);
  });

  it("keeps a FieldProps className on a row with no label or description", () => {
    const { container } = render(
      <Checkbox bordered reversed FieldProps={{ className: "custom-row" }} />,
    );
    const row = container.querySelector("[data-slot='field-row']");

    expect(row).toHaveClass("custom-row");
    expect(row).toHaveClass(fieldStyles["field-row-bare"]);
    expect(row).not.toHaveClass(styles["checkbox-label"]);
    expect(row).not.toHaveClass(styles["toggle-bordered"]);
    expect(row).not.toHaveClass(styles["toggle-reversed"]);
  });
});

/*
 * IndicatorProps leaves out `indeterminate`, which Checkbox sets on the
 * indicator itself. The cast stands in for untyped code, which the slot type
 * cannot stop: the top-level value still wins at runtime.
 */
describe("Checkbox IndicatorProps", () => {
  const icon = (container: HTMLElement) =>
    container.querySelector("[data-slot='checkbox-icon']");

  it("reaches the indicator", () => {
    const { container } = render(
      <Checkbox defaultChecked IndicatorProps={{ id: "tick" }} />,
    );
    expect(
      container.querySelector("[data-slot='checkbox-indicator']"),
    ).toHaveAttribute("id", "tick");
  });

  it("lets the top-level indeterminate win over one in the slot", () => {
    const { container } = render(
      <Checkbox
        defaultChecked
        indeterminate={false}
        IndicatorProps={{ indeterminate: true } as CheckboxIndicatorProps}
      />,
    );
    expect(icon(container)).toHaveClass("lucide-check");
    expect(icon(container)).not.toHaveClass("lucide-minus");
  });

  /* Type-level only: `pnpm typecheck` fails if a directive goes unused. */
  it("rejects IndicatorProps the control owns", () => {
    // @ts-expect-error -- `indeterminate` is set on Checkbox itself
    void (<Checkbox IndicatorProps={{ indeterminate: true }} />);
  });
});

describe("Checkbox FieldProps", () => {
  // Untyped on purpose: the types reject these keys, so this pins what a
  // caller without the types gets.
  const untyped = <T,>(slot: Record<string, unknown>) => slot as T;

  /* Type-level only: `pnpm typecheck` fails if a directive goes unused. */
  it("rejects FieldProps the control owns", () => {
    // @ts-expect-error -- `label` is set on Checkbox itself
    void (<Checkbox FieldProps={{ label: "Other" }} />);
    // @ts-expect-error -- `description` is set on Checkbox itself
    void (<Checkbox FieldProps={{ description: "Other" }} />);
    // @ts-expect-error -- `size` is set on Checkbox itself
    void (<Checkbox FieldProps={{ size: "small" }} />);
    // @ts-expect-error -- `reversed` is set on Checkbox itself
    void (<Checkbox FieldProps={{ reversed: true }} />);
    // @ts-expect-error -- `bordered` is set on Checkbox itself
    void (<Checkbox FieldProps={{ bordered: true }} />);
    // @ts-expect-error -- the row's content is Checkbox's own control
    void (<Checkbox FieldProps={{ children: "Other" }} />);
    void (
      <Checkbox
        label="Terms"
        // @ts-expect-error -- `label` is the label's content
        FieldProps={{ LabelProps: { children: "Other" } }}
      />
    );
    void (
      <Checkbox
        description="Help"
        // @ts-expect-error -- `description` is the description's content
        FieldProps={{ DescriptionProps: { children: "Other" } }}
      />
    );
  });

  it("keeps a slot label when the top level leaves it unset", () => {
    render(
      <Checkbox
        FieldProps={untyped<CheckboxProps["FieldProps"]>({ label: "Slot" })}
      />,
    );
    expect(screen.getByRole("checkbox", { name: "Slot" })).toBeInTheDocument();
  });

  it("lets the top-level values win over the same keys in FieldProps", () => {
    const { container } = render(
      <Checkbox
        label="Top"
        description="Top help"
        size="large"
        reversed={false}
        bordered={false}
        FieldProps={untyped<CheckboxProps["FieldProps"]>({
          label: "Slot",
          description: "Slot help",
          size: "small",
          reversed: true,
          bordered: true,
        })}
      />,
    );
    const row = container.querySelector("[data-slot='field-row']");

    expect(screen.getByText("Top")).toBeInTheDocument();
    expect(screen.getByText("Top help")).toBeInTheDocument();
    expect(screen.queryByText(/Slot/)).not.toBeInTheDocument();
    expect(row?.className).toContain("row-size-large");
    expect(row).not.toHaveClass(styles["toggle-reversed"]);
    expect(row).not.toHaveClass(styles["toggle-bordered"]);
  });
});

/*
 * The bordered row's state rules. The test DOM loads no CSS, so each rule's
 * selector is read off the module source and its relative `:has()` argument is
 * run as a `:scope` query against the rendered row (happy-dom rejects relative
 * arms in `matches()`).
 */
describe("Checkbox bordered row", () => {
  const bordered = css.match(/\.toggle-bordered\s*\{([\s\S]*?)\n\}/)?.[1] ?? "";
  const OWN_CHECKED = "> :is([data-checked], [data-indeterminate])";
  const OWN_FOCUS = "> :focus-visible";
  const OWN_READONLY = "> [data-readonly]";
  const TEXT_CONTROL =
    ':is([data-slot="field-label"], [data-slot="field-description"]) :is(a[href], button)';

  const row = (container: HTMLElement) =>
    container.querySelector("[data-slot='field-row']") as HTMLElement;
  const has = (element: HTMLElement, relative: string) =>
    element.querySelector(`:scope ${relative}`) !== null;
  const escape = (value: string) =>
    value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  it("scopes the checked and focus rules to the row's own control", () => {
    expect(bordered).toContain(`&:has(${OWN_CHECKED}) {`);
    expect(bordered).toContain(`&:has(${OWN_FOCUS}) {`);
    expect(bordered).not.toMatch(/&:has\(\[data-checked\]\)/);
    expect(bordered).not.toMatch(/&:has\(:focus-visible\)/);
  });

  it("matches a checked row and leaves one with a nested checked control neutral", () => {
    const { container: own } = render(
      <Checkbox bordered defaultChecked label="Accept terms" />,
    );
    expect(has(row(own), OWN_CHECKED)).toBe(true);

    const { container: nested } = render(
      <Checkbox
        bordered
        label="Accept terms"
        description={<Checkbox defaultChecked aria-label="Nested" />}
      />,
    );
    expect(has(row(nested), OWN_CHECKED)).toBe(false);
  });

  it("gives an indeterminate row the checked fill", () => {
    const { container } = render(
      <Checkbox bordered indeterminate label="Select all" />,
    );
    expect(has(row(container), OWN_CHECKED)).toBe(true);
  });

  it("rings the row for its own control's focus only", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Checkbox
        bordered
        label="Accept terms"
        description={<Checkbox aria-label="Nested" />}
      />,
    );
    await user.tab();
    expect(
      screen.getByRole("checkbox", { name: "Accept terms" }),
    ).toHaveFocus();
    expect(has(row(container), OWN_FOCUS)).toBe(true);

    await user.tab();
    expect(screen.getByRole("checkbox", { name: "Nested" })).toHaveFocus();
    expect(has(row(container), OWN_FOCUS)).toBe(false);
  });

  it("drops the hover fill from a read-only row, checked or not", () => {
    const hover = new RegExp(
      escape(`&:not(:has(${OWN_READONLY})):hover {`),
      "g",
    );
    /* Once for the resting row, once for the checked one. */
    expect(bordered.match(hover)).toHaveLength(2);
    expect(bordered).not.toMatch(/^\s*&:hover \{/m);

    const { container: readOnly } = render(
      <Checkbox bordered readOnly label="Accept terms" />,
    );
    expect(has(row(readOnly), OWN_READONLY)).toBe(true);

    const { container: editable } = render(
      <Checkbox bordered label="Accept terms" />,
    );
    expect(has(row(editable), OWN_READONLY)).toBe(false);
  });

  it("lifts links and buttons in the label and description above the overlay", () => {
    const rule = bordered.match(
      new RegExp(`& ${escape(TEXT_CONTROL)} \\{([^}]*)\\}`),
    )?.[1];
    expect(rule).toMatch(/position: relative;/);
    expect(rule).toMatch(/z-index: 1;/);

    const { container } = render(
      <Checkbox
        bordered
        label="Accept terms"
        description={<a href="#terms">Read the terms</a>}
      />,
    );
    const link = screen.getByRole("link", { name: "Read the terms" });
    expect(row(container).querySelector(`:scope ${TEXT_CONTROL}`)).toBe(link);
  });

  it("lets a link in the description take the click without toggling the row", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
    render(
      <Checkbox
        bordered
        label="Accept terms"
        description={
          <a href="#terms" onClick={onClick}>
            Read the terms
          </a>
        }
      />,
    );
    await user.click(screen.getByRole("link", { name: "Read the terms" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole("checkbox", { name: "Accept terms" }),
    ).not.toBeChecked();
  });
});
