import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

import { Group } from "./group";

describe("Group", () => {
  it("renders a flex container with data-slot=group", () => {
    render(<Group data-testid="group">x</Group>);
    const group = screen.getByTestId("group");
    expect(group).toHaveAttribute("data-slot", "group");
    expect(group).toHaveStyle({ display: "flex" });
  });

  it("forwards Box props with ax/ay un-swapped (row layout)", () => {
    render(
      <Group ax="center" p={4} data-testid="group">
        x
      </Group>,
    );
    const group = screen.getByTestId("group");
    // Group does not swap ax/ay: `ax` maps to justify-content (main axis).
    expect(group).toHaveAttribute("data-ui-ax", "center");
    // Spacing props forward through to the underlying Box.
    expect(group).toHaveAttribute("data-ui-p", "4");
  });

  it("wraps children with the wrap toggle", () => {
    render(
      <Group wrap data-testid="group">
        x
      </Group>,
    );
    expect(screen.getByTestId("group")).toHaveAttribute("data-ui-wrap", "");
  });

  it("lets a child size itself against its siblings with flex", () => {
    render(
      <Group>
        <Group flex={1} data-testid="one" />
        <Group flex={2} data-testid="two" />
      </Group>,
    );
    expect(screen.getByTestId("one")).toHaveAttribute("data-ui-flex", "1");
    expect(screen.getByTestId("two")).toHaveAttribute("data-ui-flex", "2");
  });

  it("rounds its corners with the rounded toggle", () => {
    const { rerender } = render(
      <Group rounded data-testid="group">
        x
      </Group>,
    );
    const group = screen.getByTestId("group");
    expect(group).toHaveAttribute("data-ui-rounded", "");
    expect(group).not.toHaveAttribute("rounded");

    rerender(
      <Group rounded={false} data-testid="group">
        x
      </Group>,
    );
    expect(group).not.toHaveAttribute("data-ui-rounded");
  });
});
