import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "@uiid/buttons";
import React from "react";
import { createPortal } from "react-dom";
import { describe, it, expect, vi } from "vitest";

import { matchesComposition } from "../shared/matches-composition";
import { Textarea } from "./textarea";
import type { TextareaProps } from "./textarea.types";

import inputStyles from "../input/input.module.css";
import styles from "./textarea.module.css";

describe("Textarea", () => {
  // ============================================
  // RENDERING
  // ============================================

  it("renders a textarea element", () => {
    render(<Textarea />);
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("renders with a placeholder", () => {
    render(<Textarea placeholder="Enter your message..." />);
    expect(
      screen.getByPlaceholderText("Enter your message..."),
    ).toBeInTheDocument();
  });

  it("renders with a label", () => {
    render(<Textarea label="Message" />);
    expect(screen.getByLabelText("Message")).toBeInTheDocument();
  });

  it("renders with a description that describes the textarea", () => {
    render(<Textarea label="Message" description="Markdown is supported." />);
    expect(screen.getByRole("textbox")).toHaveAccessibleDescription(
      "Markdown is supported.",
    );
  });

  it("renders with a description", () => {
    render(<Textarea description="Please provide detailed feedback." />);
    expect(
      screen.getByText("Please provide detailed feedback."),
    ).toBeInTheDocument();
  });

  it("renders with data-slot attribute", () => {
    render(<Textarea />);
    expect(screen.getByRole("textbox")).toHaveAttribute(
      "data-slot",
      "textarea",
    );
  });

  it("applies custom className", () => {
    render(<Textarea className="custom-class" />);
    expect(screen.getByRole("textbox")).toHaveClass("custom-class");
  });

  it("forwards additional props to textarea element", () => {
    render(<Textarea data-testid="test-textarea" />);
    expect(screen.getByTestId("test-textarea")).toBeInTheDocument();
  });

  // ============================================
  // ROWS
  // ============================================

  it("renders with default rows", () => {
    render(<Textarea />);
    expect(screen.getByRole("textbox")).toHaveAttribute("rows", "3");
  });

  it("renders with custom rows", () => {
    render(<Textarea rows={5} />);
    expect(screen.getByRole("textbox")).toHaveAttribute("rows", "5");
  });

  // ============================================
  // DISABLED AND READ-ONLY STATE
  // ============================================

  it("can be disabled", () => {
    render(<Textarea disabled />);
    expect(screen.getByRole("textbox")).toBeDisabled();
  });

  it("does not allow typing when disabled", async () => {
    const user = userEvent.setup();
    render(<Textarea disabled />);

    const textarea = screen.getByRole("textbox");
    await user.type(textarea, "Hello");

    expect(textarea).toHaveValue("");
  });

  it("can be read only", async () => {
    const user = userEvent.setup();
    render(<Textarea readOnly defaultValue="Fixed" />);

    await user.type(screen.getByRole("textbox"), "!");

    expect(screen.getByRole("textbox")).toHaveAttribute("readonly");
    expect(screen.getByRole("textbox")).toHaveValue("Fixed");
  });

  // ============================================
  // REQUIRED STATE
  // ============================================

  it("renders required indicator with label", () => {
    render(<Textarea label="Message" required />);
    expect(screen.getByText("Message")).toHaveAttribute(
      "data-required",
      "true",
    );
  });

  it("has required attribute when required", () => {
    render(<Textarea required />);
    expect(screen.getByRole("textbox")).toBeRequired();
  });

  // ============================================
  // INTERACTIONS
  // ============================================

  it("handles user input", async () => {
    const user = userEvent.setup();
    render(<Textarea />);

    const textarea = screen.getByRole("textbox");
    await user.type(textarea, "Hello, World!");

    expect(textarea).toHaveValue("Hello, World!");
  });

  it("handles multiline input", async () => {
    const user = userEvent.setup();
    render(<Textarea />);

    const textarea = screen.getByRole("textbox");
    await user.type(textarea, "Line 1{enter}Line 2{enter}Line 3");

    expect(textarea).toHaveValue("Line 1\nLine 2\nLine 3");
  });

  it("is able to be focused", async () => {
    const user = userEvent.setup();
    render(<Textarea />);

    const textarea = screen.getByRole("textbox");
    await user.click(textarea);

    expect(textarea).toHaveFocus();
  });

  it("supports keyboard navigation", async () => {
    const user = userEvent.setup();
    render(<Textarea />);

    const textarea = screen.getByRole("textbox");
    await user.tab();

    expect(textarea).toHaveFocus();
  });

  // ============================================
  // CONTROLLED VALUE
  // ============================================

  it("renders with defaultValue", () => {
    render(<Textarea defaultValue="Initial content" />);
    expect(screen.getByRole("textbox")).toHaveValue("Initial content");
  });

  it("renders with controlled value", () => {
    render(<Textarea value="Controlled content" onChange={() => {}} />);
    expect(screen.getByRole("textbox")).toHaveValue("Controlled content");
  });

  it("drives a controlled value through onValueChange", async () => {
    const user = userEvent.setup();
    const Controlled = () => {
      const [value, setValue] = React.useState("");
      return <Textarea value={value} onValueChange={setValue} />;
    };
    render(<Controlled />);

    await user.type(screen.getByRole("textbox"), "hi");
    expect(screen.getByRole("textbox")).toHaveValue("hi");
  });

  // ============================================
  // REF FORWARDING
  // ============================================

  it("forwards ref to textarea element", () => {
    const ref = React.createRef<HTMLTextAreaElement>();
    render(<Textarea ref={ref} />);

    expect(ref.current).toBeInstanceOf(HTMLTextAreaElement);
    expect(ref.current?.tagName).toBe("TEXTAREA");
  });

  it("forwards ref to textarea element when label is provided", () => {
    const ref = React.createRef<HTMLTextAreaElement>();
    render(<Textarea ref={ref} label="With Label" />);

    expect(ref.current).toBeInstanceOf(HTMLTextAreaElement);
    expect(ref.current?.tagName).toBe("TEXTAREA");
  });

  // ============================================
  // VARIANTS
  // ============================================

  it.each(["xsmall", "small", "medium", "large"] as const)(
    "carries the %s tier",
    (size) => {
      render(<Textarea size={size} />);
      expect(screen.getByRole("textbox")).toHaveClass(styles[`size-${size}`]);
    },
  );

  it("falls back to the medium tier", () => {
    render(<Textarea />);
    expect(screen.getByRole("textbox")).toHaveClass(styles["size-medium"]);
  });

  it("sizes the field chrome to the same tier", () => {
    const { container } = render(<Textarea label="Notes" size="small" />);
    expect(
      container.querySelector("[data-slot='field-root']")?.className,
    ).toMatch(/size-small/);
  });

  it("resizes vertically by default", () => {
    render(<Textarea />);
    expect(screen.getByRole("textbox")).toHaveClass(styles["resize-vertical"]);
  });

  it.each(["none", "vertical", "horizontal", "both"] as const)(
    "carries the %s resize axis",
    (resize) => {
      render(<Textarea resize={resize} />);
      expect(screen.getByRole("textbox")).toHaveClass(
        styles[`resize-${resize}`],
      );
    },
  );
});

describe("Textarea single render path", () => {
  it("renders a textarea whether or not a label is given", () => {
    const { container: bare } = render(<Textarea />);
    const { container: labelled } = render(<Textarea label="Message" />);
    expect(bare.querySelector("[data-slot='textarea']")?.tagName).toBe(
      "TEXTAREA",
    );
    expect(labelled.querySelector("[data-slot='textarea']")?.tagName).toBe(
      "TEXTAREA",
    );
  });

  it("wires an unlabelled textarea into a field root", () => {
    const { container } = render(<Textarea />);
    expect(
      container.querySelector("[data-slot='field-root']"),
    ).toBeInTheDocument();
  });
});

describe("Textarea Field.Control surface", () => {
  it("supports Field.Control's onValueChange", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Textarea onValueChange={onValueChange} />);
    await user.type(screen.getByRole("textbox"), "hi");
    expect(onValueChange).toHaveBeenLastCalledWith("hi", expect.anything());
  });

  /* FieldControl reads id, value, defaultValue, autoFocus and disabled off its
     own props, not the render element. Spreading them onto the slotted
     `<textarea>` leaves the label on a generated id and filled state stuck. */
  it("keeps a caller's id wired to the label", async () => {
    const user = userEvent.setup();
    render(<Textarea id="notes" label="Notes" />);

    const textarea = screen.getByRole("textbox");
    expect(textarea).toHaveAttribute("id", "notes");
    expect(screen.getByText("Notes")).toHaveAttribute("for", "notes");
    await user.click(screen.getByText("Notes"));
    expect(textarea).toHaveFocus();
  });

  it("drops data-filled when a controlled value is cleared from outside", () => {
    const { rerender } = render(<Textarea value="hi" onChange={() => {}} />);
    expect(screen.getByRole("textbox")).toHaveAttribute("data-filled");

    rerender(<Textarea value="" onChange={() => {}} />);
    expect(screen.getByRole("textbox")).not.toHaveAttribute("data-filled");
  });

  it("marks a disabled textarea with the control's data-disabled state", () => {
    render(<Textarea disabled />);
    const textarea = screen.getByRole("textbox");
    expect(textarea).toBeDisabled();
    expect(textarea).toHaveAttribute("data-disabled");
  });
});

describe("Textarea keeps the field's aria wiring", () => {
  const describedBy = () =>
    screen.getByRole("textbox").getAttribute("aria-describedby")?.split(" ");

  it("merges a caller's aria-describedby with the field's description", () => {
    render(
      <>
        <span id="counter">0 / 40</span>
        <Textarea label="Bio" description="Short" aria-describedby="counter" />
      </>,
    );
    expect(describedBy()).toContain("counter");
    expect(describedBy()).toContain(screen.getByText("Short").id);
  });

  it("merges a caller's aria-describedby with the field's error", () => {
    render(
      <>
        <span id="counter">0 / 40</span>
        <Textarea
          label="Bio"
          aria-describedby="counter"
          FieldProps={{
            invalid: true,
            ErrorProps: { match: true, children: "Too short" },
          }}
        />
      </>,
    );
    expect(describedBy()).toContain("counter");
    expect(describedBy()).toContain(screen.getByText("Too short").id);
  });

  it("stays invalid when a caller passes aria-invalid false to an invalid field", () => {
    render(
      <Textarea
        label="Bio"
        aria-invalid={false}
        FieldProps={{
          invalid: true,
          ErrorProps: { match: true, children: "Too short" },
        }}
      />,
    );
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
  });
});

describe("Textarea invalid treatment", () => {
  it("adopts the shared invalid composition", () => {
    render(<Textarea />);
    expect(screen.getByRole("textbox").className).toMatch(/composes-invalid/);
  });
});

describe("Textarea validity", () => {
  it("is marked invalid, with the error shown, when the field is driven invalid", () => {
    render(
      <Textarea
        label="Notes"
        FieldProps={{
          invalid: true,
          ErrorProps: { match: true, children: "Too short" },
        }}
      />,
    );
    const textarea = screen.getByRole("textbox");

    expect(textarea).toHaveAttribute("aria-invalid", "true");
    expect(textarea).toHaveAttribute("data-invalid");
    expect(screen.getByText("Too short")).toHaveAttribute(
      "data-slot",
      "field-error",
    );
  });
});

/*
 * react-hook-form's `register` hands back `name`, `onChange`, `onBlur` and a
 * callback `ref`, spread straight onto the control.
 */
describe("Textarea with a register-shaped spread", () => {
  it("lands name, ref and the change and blur handlers on the textarea", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onBlur = vi.fn();
    let registered: HTMLTextAreaElement | null = null;
    const ref = (element: HTMLTextAreaElement | null) => {
      registered = element;
    };

    render(
      <Textarea label="Notes" {...{ name: "notes", onChange, onBlur, ref }} />,
    );
    const textarea = screen.getByRole("textbox");
    await user.type(textarea, "hi");
    await user.tab();

    expect(registered).toBe(textarea);
    expect(textarea).toHaveAttribute("name", "notes");
    expect(onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ target: textarea }),
    );
    expect(onBlur).toHaveBeenCalled();
  });
});

describe("Textarea required reaches the control", () => {
  it("marks the textarea itself required", () => {
    render(<Textarea label="Bio" required />);
    expect(screen.getByRole("textbox")).toBeRequired();
  });
});

describe("Textarea shared compositions", () => {
  const className = () => screen.getByRole("textbox").className;

  it("paints the shared field surface rather than its own copy of it", () => {
    render(<Textarea />);
    expect(className()).toMatch(/composes-field-surface(?!-)/);
  });

  it.each(["xsmall", "small", "medium", "large"] as const)(
    "composes the shared %s tier instead of restating it",
    (size) => {
      render(<Textarea size={size} />);
      expect(className()).toMatch(new RegExp(`composes-size-${size}`));
    },
  );

  it("composes the shared ghost surface", () => {
    render(<Textarea variant="ghost" />);
    expect(className()).toMatch(/composes-field-surface-ghost/);
  });

  it('fills with w="full" on the textarea', () => {
    render(<Textarea w="full" />);
    expect(screen.getByRole("textbox")).toHaveAttribute("data-ui-w", "full");
  });
});

describe("Textarea color", () => {
  const className = () => screen.getByRole("textbox").className;

  it("tints the control with the palette hue", () => {
    render(<Textarea color="blue" />);

    expect(screen.getByRole("textbox")).toHaveClass("palette-blue");
    expect(className()).toMatch(/composes-field-surface-color/);
  });

  it("leaves the control on the plain surface with no color", () => {
    render(<Textarea />);
    expect(className()).not.toMatch(/composes-field-surface-color/);
  });

  it("keeps the hue off the native color attribute", () => {
    render(<Textarea color="blue" />);
    expect(screen.getByRole("textbox")).not.toHaveAttribute("color");
  });

  /* The hue rides the same shared composition Input wears, so the two cannot
     drift apart. */
  it("wears the same shared composition Input does", () => {
    render(<Textarea color="blue" variant="ghost" />);
    expect(className()).toMatch(/composes-field-surface-color/);
    expect(className()).toMatch(/composes-field-surface-ghost/);
  });
});

describe("Textarea before/after slots", () => {
  const wrapper = (container: HTMLElement) =>
    container.querySelector("[data-slot='input-wrapper']");

  it("leaves the wrapper box-less and keeps its own surface when neither slot is set", () => {
    const { container } = render(<Textarea variant="ghost" color="blue" />);
    const textarea = screen.getByRole("textbox");

    expect(wrapper(container)?.className).toMatch(/input-wrapper-bare/);
    expect(wrapper(container)).not.toHaveAttribute("data-orientation");
    expect(textarea.className).not.toMatch(/textarea-inner/);
    expect(textarea.className).toMatch(/composes-field-surface-ghost/);
    expect(textarea).toHaveClass("palette-blue");
  });

  it("wraps the control in a vertical InputWrapper when before is set", () => {
    const { container } = render(<Textarea before="top" />);
    expect(wrapper(container)).toHaveAttribute("data-orientation", "vertical");
    expect(
      container.querySelector("[data-slot='input-before']"),
    ).toHaveTextContent("top");
    expect(container.querySelector("[data-slot='input-after']")).toBeNull();
  });

  it("wraps the control in a vertical InputWrapper when after is set", () => {
    const { container } = render(<Textarea after="bottom" />);
    expect(wrapper(container)).toHaveAttribute("data-orientation", "vertical");
    expect(container.querySelector("[data-slot='input-before']")).toBeNull();
    expect(
      container.querySelector("[data-slot='input-after']"),
    ).toHaveTextContent("bottom");
  });

  it("orders the parts as before, textarea, after", () => {
    const { container } = render(<Textarea before="top" after="bottom" />);
    const slots = Array.from(wrapper(container)?.children ?? []).map((el) =>
      el.getAttribute("data-slot"),
    );
    expect(slots).toEqual(["input-before", "textarea", "input-after"]);
  });

  it("moves variant, w and color to the wrapper", () => {
    const { container } = render(
      <Textarea before="top" variant="ghost" w="full" color="blue" />,
    );
    const surface = wrapper(container);
    const textarea = screen.getByRole("textbox");

    expect(surface?.className).toMatch(/composes-field-surface-ghost/);
    expect(surface).toHaveAttribute("data-ui-w", "full");
    expect(surface).toHaveClass("palette-blue");
    expect(surface?.className).toMatch(/composes-field-surface-color/);

    expect(textarea.className).not.toMatch(/composes-field-surface-ghost/);
    expect(textarea).not.toHaveAttribute("data-ui-w");
    expect(textarea).not.toHaveClass("palette-blue");
    expect(textarea.className).not.toMatch(/composes-field-surface-color/);
  });

  /* The wrapper dims, reddens and rings once for the whole surface. A second
     copy on the textarea would compound the disabled opacity, and its own
     `color` would outrank the hue's text colour it should inherit. */
  it("drops every surface composition from the inner textarea", () => {
    render(<Textarea before="top" disabled />);
    const textarea = screen.getByRole("textbox");

    expect(textarea).not.toHaveClass(styles["textarea"]);
    expect(textarea.className).not.toMatch(
      /composes-(field-surface|invalid|disabled)/,
    );
    expect(textarea.className).toMatch(/composes-text/);
  });

  it("keeps size and resize on the inner textarea and hands size to the wrapper too", () => {
    const { container } = render(
      <Textarea before="top" size="large" resize="none" />,
    );
    const textarea = screen.getByRole("textbox");

    expect(textarea).toHaveClass(styles["textarea-inner"]);
    expect(textarea).toHaveClass(styles["size-large"]);
    expect(textarea).toHaveClass(styles["resize-none"]);
    expect(wrapper(container)?.className).toMatch(/size-large/);
    expect(wrapper(container)?.className).not.toMatch(/composes-size-/);
  });

  it("still lands ref, rows, name and className on the textarea", () => {
    const ref = React.createRef<HTMLTextAreaElement>();
    render(
      <Textarea
        before="top"
        ref={ref}
        rows={6}
        name="bio"
        className="custom"
      />,
    );
    const textarea = screen.getByRole("textbox");

    expect(ref.current).toBe(textarea);
    expect(textarea).toHaveAttribute("rows", "6");
    expect(textarea).toHaveAttribute("name", "bio");
    expect(textarea).toHaveClass("custom");
  });

  /* The wrapper reads disabled and invalid off its direct children through
     `:has(> …)`, so both have to land on the slotted `<textarea>` itself. */
  it("keeps disabled and invalid on the slotted textarea for the wrapper to read", () => {
    const { container } = render(
      <Textarea before="top" disabled aria-invalid="true" />,
    );
    const textarea = screen.getByRole("textbox");

    expect(textarea).toBeDisabled();
    expect(textarea).toHaveAttribute("aria-invalid", "true");
    expect(textarea.parentElement).toBe(wrapper(container));
    expect(wrapper(container)?.className).toMatch(/composes-disabled-within/);
  });

  it("dims the wrapper while the textarea is disabled", () => {
    const { container } = render(<Textarea before="top" disabled />);
    expect(matchesComposition(wrapper(container), "disabled-within")).toBe(
      true,
    );
  });

  it("dims the wrapper while the textarea is aria-disabled, as it does a bare one", () => {
    const { container } = render(
      <Textarea before="top" aria-disabled="true" />,
    );
    expect(matchesComposition(wrapper(container), "disabled-within")).toBe(
      true,
    );
  });

  /* PromptInput puts its submit Button in `after`; disabling that button must
     not dim the field or lock the textarea behind `pointer-events: none`. */
  it("leaves the wrapper undimmed and typeable while a button in a slot is disabled", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Textarea
        after={
          <Button disabled data-disabled="" aria-disabled="true">
            Send
          </Button>
        }
      />,
    );

    expect(screen.getByRole("button", { name: "Send" })).toBeDisabledForUser();
    expect(matchesComposition(wrapper(container), "disabled-within")).toBe(
      false,
    );
    await user.type(screen.getByRole("textbox"), "hi");
    expect(screen.getByRole("textbox")).toHaveValue("hi");
  });

  it.each([
    ["data-invalid", { "data-invalid": "" }],
    ["aria-invalid", { "aria-invalid": "true" as const }],
  ])("reddens the wrapper when the textarea carries %s", (_, invalidProps) => {
    const { container } = render(<Textarea before="top" {...invalidProps} />);
    expect(matchesComposition(wrapper(container), "invalid")).toBe(true);
  });

  it("leaves the wrapper's edge alone when a control in a slot is invalid", () => {
    const { container } = render(
      <Textarea
        before={<input aria-label="Tag" aria-invalid="true" data-invalid="" />}
      />,
    );
    expect(matchesComposition(wrapper(container), "invalid")).toBe(false);
  });

  it("still reports onValueChange from the slotted textarea", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Textarea after="bottom" onValueChange={onValueChange} />);
    await user.type(screen.getByRole("textbox"), "hi");
    expect(onValueChange).toHaveBeenLastCalledWith("hi", expect.anything());
  });

  it("lets a button in the after slot take a click and follow the textarea in tab order", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Textarea
        after={
          <button type="button" onClick={onClick}>
            Send
          </button>
        }
      />,
    );
    const textarea = screen.getByRole("textbox");
    const button = screen.getByRole("button", { name: "Send" });

    await user.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);

    textarea.focus();
    await user.tab();
    expect(button).toHaveFocus();
  });
});

/* Field reads `disabled` off its root, not the control, so the label and
   description only dim when Textarea hands it up. `w` reaches the root as
   well as the control, so the field stretches with the control it holds. */
describe("Textarea hands disabled and w to Field", () => {
  it("dims the label and description with a disabled textarea", () => {
    render(<Textarea label="Notes" description="Optional" disabled />);
    expect(screen.getByText("Notes")).toHaveAttribute("data-disabled");
    expect(screen.getByText("Optional")).toHaveAttribute("data-disabled");
  });

  it("leaves the label and description undimmed while enabled", () => {
    render(<Textarea label="Notes" description="Optional" />);
    expect(screen.getByText("Notes")).not.toHaveAttribute("data-disabled");
    expect(screen.getByText("Optional")).not.toHaveAttribute("data-disabled");
  });

  it('stretches the field root with w="full"', () => {
    const { container } = render(<Textarea w="full" />);
    expect(container.querySelector("[data-slot='field-root']")).toHaveAttribute(
      "data-ui-w",
      "full",
    );
  });

  it("leaves the field root at its own width without w", () => {
    const { container } = render(<Textarea />);
    expect(
      container.querySelector("[data-slot='field-root']"),
    ).not.toHaveAttribute("data-ui-w");
  });
});

describe("Textarea slot click-to-focus", () => {
  it("focuses the textarea when plain slot content is pressed", async () => {
    const user = userEvent.setup();
    render(<Textarea before={<span>3 files attached</span>} />);

    await user.click(screen.getByText("3 files attached"));
    expect(screen.getByRole("textbox")).toHaveFocus();
  });

  it("leaves a press on a button in a slot to the button", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Textarea
        after={
          <button type="button" onClick={onClick}>
            Send
          </button>
        }
      />,
    );

    await user.click(screen.getByRole("button", { name: "Send" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("textbox")).not.toHaveFocus();
  });
});

describe("Textarea inert slots", () => {
  it("makes the slots inert while the textarea is disabled", () => {
    const { container } = render(
      <Textarea
        before="top"
        after={<button type="button">Send</button>}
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

  it.each([true, "true"] as const)(
    "makes the slots inert while the textarea is aria-disabled=%s",
    async (ariaDisabled) => {
      const user = userEvent.setup();
      const { container } = render(
        <Textarea
          before="top"
          after={<button type="button">Send</button>}
          aria-disabled={ariaDisabled}
        />,
      );

      expect(
        container.querySelector("[data-slot='input-before']"),
      ).toHaveAttribute("inert");
      expect(
        container.querySelector("[data-slot='input-after']"),
      ).toHaveAttribute("inert");

      await user.tab();
      await user.tab();
      expect(screen.getByRole("button", { name: "Send" })).not.toHaveFocus();
    },
  );

  it.each([false, "false"] as const)(
    "leaves the slots interactive while the textarea is aria-disabled=%s",
    (ariaDisabled) => {
      const { container } = render(
        <Textarea before="top" after="bottom" aria-disabled={ariaDisabled} />,
      );

      expect(
        container.querySelector("[data-slot='input-before']"),
      ).not.toHaveAttribute("inert");
      expect(
        container.querySelector("[data-slot='input-after']"),
      ).not.toHaveAttribute("inert");
    },
  );

  it("moves focus from a slot button to the textarea when it goes aria-disabled", async () => {
    const user = userEvent.setup();
    const { rerender } = render(
      <Textarea
        aria-label="Message"
        after={<button type="button">Send</button>}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Send" }));
    expect(screen.getByRole("button", { name: "Send" })).toHaveFocus();

    rerender(
      <Textarea
        aria-label="Message"
        after={<button type="button">Send</button>}
        aria-disabled
      />,
    );
    expect(screen.getByRole("textbox", { name: "Message" })).toHaveFocus();
  });

  it("does not move focus to a natively disabled textarea", async () => {
    const user = userEvent.setup();
    const { rerender } = render(
      <Textarea
        aria-label="Message"
        after={<button type="button">Send</button>}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Send" }));

    rerender(
      <Textarea
        aria-label="Message"
        after={<button type="button">Send</button>}
        disabled
      />,
    );
    expect(screen.getByRole("textbox", { name: "Message" })).not.toHaveFocus();
  });

  it("leaves the slots interactive while the textarea is enabled", () => {
    const { container } = render(<Textarea before="top" after="bottom" />);

    expect(
      container.querySelector("[data-slot='input-before']"),
    ).not.toHaveAttribute("inert");
    expect(
      container.querySelector("[data-slot='input-after']"),
    ).not.toHaveAttribute("inert");
  });
});

describe("Textarea slot wiring", () => {
  const wrapper = (container: HTMLElement) =>
    container.querySelector("[data-slot='input-wrapper']");

  it.each([
    ["false", false],
    ["null", null],
    ["an empty string", ""],
    ["an empty list", []],
    ["a list of empty nodes", [null, false]],
  ])("treats %s as no slot", (_, empty) => {
    const { container } = render(<Textarea before={empty} after={empty} />);

    expect(wrapper(container)).toHaveClass(inputStyles["input-wrapper-bare"]);
    expect(container.querySelector("[data-slot='input-before']")).toBeNull();
  });

  it("renders 0 inside the slot rather than beside it", () => {
    const { container } = render(<Textarea before={0} />);

    expect(
      container.querySelector("[data-slot='input-before']"),
    ).toHaveTextContent("0");
    expect(wrapper(container)).toHaveAttribute("data-orientation", "vertical");
  });

  it("keeps the textarea mounted, focused and filled as a slot comes and goes", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<Textarea aria-label="Message" />);
    const textarea = screen.getByRole("textbox");

    await user.type(textarea, "draft");
    rerender(<Textarea aria-label="Message" after="bottom" />);

    expect(screen.getByRole("textbox")).toBe(textarea);
    expect(textarea).toHaveFocus();
    expect(textarea).toHaveValue("draft");
    expect(textarea).toHaveClass(styles["textarea-inner"]);

    rerender(<Textarea aria-label="Message" />);
    expect(screen.getByRole("textbox")).toBe(textarea);
    expect(textarea).toHaveFocus();
    expect(textarea).toHaveClass(styles["textarea"]);
  });

  it("composes the shared slot treatment on each slot", () => {
    const { container } = render(<Textarea before="top" after="bottom" />);

    for (const slot of ["input-before", "input-after"]) {
      const element = container.querySelector(`[data-slot='${slot}']`);
      expect(element).toHaveClass(inputStyles["input-slot"]);
      expect(element?.className).toMatch(/composes-field-slot/);
    }
  });

  it("falls back to the medium tier on the wrapper", () => {
    const { container } = render(<Textarea before="top" />);
    expect(wrapper(container)).toHaveClass(inputStyles["size-medium"]);
  });

  it("keeps the label and description wired to the slotted textarea", () => {
    render(
      <Textarea
        before="top"
        after="bottom"
        label="Message"
        description="Markdown is supported."
      />,
    );

    expect(screen.getByLabelText("Message")).toBe(screen.getByRole("textbox"));
    expect(screen.getByRole("textbox")).toHaveAccessibleDescription(
      "Markdown is supported.",
    );
  });
});

describe("Textarea slot press guards", () => {
  /* A dialog popup carries `tabindex="-1"`, which an unscoped `closest` would
     mistake for interactive slot content. */
  it("focuses the textarea from plain slot content inside a tabindex ancestor", async () => {
    const user = userEvent.setup();
    render(
      <div role="dialog" tabIndex={-1}>
        <Textarea aria-label="Message" before={<span>3 files attached</span>} />
      </div>,
    );

    await user.click(screen.getByText("3 files attached"));
    expect(screen.getByRole("textbox", { name: "Message" })).toHaveFocus();
  });

  it("leaves a press in a slot's portal to the portal", async () => {
    const user = userEvent.setup();
    render(
      <Textarea
        aria-label="Message"
        after={createPortal(
          <div>
            <input aria-label="Search" />
            <span>No results</span>
          </div>,
          document.body,
        )}
      />,
    );

    await user.click(screen.getByLabelText("Search"));
    expect(screen.getByLabelText("Search")).toHaveFocus();

    await user.click(screen.getByText("No results"));
    expect(screen.getByLabelText("Message")).not.toHaveFocus();
  });

  it("leaves focus alone on a right-click on slot content", async () => {
    const user = userEvent.setup();
    render(<Textarea before={<span>3 files attached</span>} />);

    await user.pointer({
      keys: "[MouseRight]",
      target: screen.getByText("3 files attached"),
    });
    expect(screen.getByRole("textbox")).not.toHaveFocus();
  });
});

describe("Textarea FieldProps", () => {
  it("reaches the field around it", () => {
    const { container } = render(
      <Textarea FieldProps={{ className: "outer", mt: 2 }} />,
    );
    const field = container.querySelector("[data-slot='field-root']");
    expect(field).toHaveClass("outer");
    expect(field).toHaveAttribute("data-ui-mt", "2");
  });

  /* The cast stands in for untyped code, which the slot type cannot stop. */
  it("lets a top-level w win over one in the slot", () => {
    const { container } = render(
      <Textarea
        w={200}
        FieldProps={{ w: "full" } as TextareaProps["FieldProps"]}
      />,
    );
    expect(container.querySelector("[data-slot='field-root']")).toHaveAttribute(
      "data-ui-w",
      "200",
    );
    expect(screen.getByRole("textbox")).toHaveAttribute("data-ui-w", "200");
  });

  /* The cast stands in for untyped code, which the slot type cannot stop. */
  it("lets a top-level label win over one in the slot", () => {
    render(<Textarea label="Top" FieldProps={{ label: "Slot" } as never} />);
    expect(screen.getByText("Top")).toBeInTheDocument();
    expect(screen.queryByText("Slot")).not.toBeInTheDocument();
  });

  /* Type-level only: `pnpm typecheck` fails if a directive goes unused. */
  it("rejects FieldProps the control owns", () => {
    void (
      <Textarea
        // @ts-expect-error -- `w` is set on Textarea itself
        FieldProps={{ w: "full" }}
      />
    );
    void (
      <Textarea
        // @ts-expect-error -- `label` is set on Textarea itself
        FieldProps={{ label: "Other" }}
      />
    );
    void (
      <Textarea
        // @ts-expect-error -- `action` is set on Textarea itself
        FieldProps={{ action: "Other" }}
      />
    );
    void (
      <Textarea
        // @ts-expect-error -- `name` is set on Textarea itself
        FieldProps={{ name: "other" }}
      />
    );
    void (
      <Textarea
        // @ts-expect-error -- `required` is set on Textarea itself
        FieldProps={{ required: true }}
      />
    );
    void (
      <Textarea
        // @ts-expect-error -- `disabled` is set on Textarea itself
        FieldProps={{ disabled: true }}
      />
    );
    void (
      <Textarea
        // @ts-expect-error -- `size` is set on Textarea itself
        FieldProps={{ size: "small" }}
      />
    );
  });
});
