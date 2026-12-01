import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

import { Separator } from "./separator";

describe("Separator", () => {
  it("renders a horizontal separator with role + data-slot by default", () => {
    render(<Separator data-testid="separator" />);
    const sep = screen.getByTestId("separator");
    expect(sep).toHaveAttribute("role", "separator");
    expect(sep).toHaveAttribute("data-slot", "separator");
    expect(sep).toHaveAttribute("data-orientation", "horizontal");
  });

  it("renders an hr, keeping data-slot over Box's own", () => {
    render(<Separator orientation="vertical" data-testid="separator" />);
    const sep = screen.getByTestId("separator");
    expect(sep.tagName).toBe("HR");
    expect(sep).toHaveAttribute("data-slot", "separator");
  });

  it("reflects the orientation prop on data- and aria-orientation", () => {
    render(<Separator orientation="vertical" data-testid="separator" />);
    const sep = screen.getByTestId("separator");
    expect(sep).toHaveAttribute("data-orientation", "vertical");
    expect(sep).toHaveAttribute("aria-orientation", "vertical");
  });

  it("renders children between separator lines and preserves a11y attrs", () => {
    render(
      <Separator orientation="vertical" data-testid="separator">
        <span>or continue</span>
      </Separator>,
    );
    const sep = screen.getByTestId("separator");
    expect(sep).toHaveAttribute("role", "separator");
    expect(sep).toHaveAttribute("aria-orientation", "vertical");
    expect(sep).toHaveAttribute("data-slot", "separator");
    expect(sep).toContainElement(screen.getByText("or continue"));
  });

  it("marks the line segments around children as separator-line, not box", () => {
    render(<Separator data-testid="separator">OR</Separator>);
    const sep = screen.getByTestId("separator");
    const lines = sep.querySelectorAll('[data-slot="separator-line"]');
    expect(lines).toHaveLength(2);
    expect(sep.querySelector('[data-slot="box"]')).toBeNull();
  });
});
