import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

import { Stack } from "./stack";

describe("Stack", () => {
  it("renders a flex column with data-slot=stack", () => {
    render(<Stack data-testid="stack">x</Stack>);
    const stack = screen.getByTestId("stack");
    expect(stack).toHaveAttribute("data-slot", "stack");
    expect(stack).toHaveStyle({
      display: "inline-flex",
      flexDirection: "column",
    });
  });

  it("stretches children across the column by default", () => {
    render(<Stack data-testid="stack">x</Stack>);
    const stack = screen.getByTestId("stack");
    expect(stack).toHaveStyle({ alignItems: "stretch" });
    expect(stack).not.toHaveAttribute("data-ui-ay");
  });

  it("forwards Box props and swaps ax/ay for column layout", () => {
    render(
      <Stack ax="center" p={4} data-testid="stack">
        x
      </Stack>,
    );
    const stack = screen.getByTestId("stack");
    // Stack swaps ax/ay: the user's `ax` maps to align-items (cross axis).
    expect(stack).toHaveAttribute("data-ui-ay", "center");
    // Spacing props forward through to the underlying Box.
    expect(stack).toHaveAttribute("data-ui-p", "4");
  });

  it("rounds its corners with the rounded toggle", () => {
    const { rerender } = render(
      <Stack rounded data-testid="stack">
        x
      </Stack>,
    );
    const stack = screen.getByTestId("stack");
    expect(stack).toHaveAttribute("data-ui-rounded", "");
    expect(stack).not.toHaveAttribute("rounded");

    rerender(
      <Stack rounded={false} data-testid="stack">
        x
      </Stack>,
    );
    expect(stack).not.toHaveAttribute("data-ui-rounded");
  });
});
