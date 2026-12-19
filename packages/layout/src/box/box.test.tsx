import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";

import { Box } from "./box";

import styles from "./box.module.css";

describe("Box", () => {
  it("renders children inside a div with data-slot", () => {
    render(<Box data-testid="box">Hello</Box>);
    const box = screen.getByTestId("box");
    expect(box.tagName).toBe("DIV");
    expect(box).toHaveAttribute("data-slot", "box");
    expect(box).toHaveTextContent("Hello");
  });

  it("puts attribute-backed spacing props on the element as data and a raw var", () => {
    render(
      <Box p={4} data-testid="box">
        x
      </Box>,
    );
    const box = screen.getByTestId("box");
    expect(box).toHaveAttribute("data-ui-p", "4");
    expect(box.style.getPropertyValue("--props-p")).toBe("4");
  });

  it("turns other numeric spacing props into a calc() inline style", () => {
    render(
      <Box px={4} data-testid="box">
        x
      </Box>,
    );
    expect(screen.getByTestId("box")).toHaveAttribute("data-ui-px", "4");
  });

  it("turns string alignment props into a plain inline style", () => {
    render(
      <Box ax="center" data-testid="box">
        x
      </Box>,
    );
    expect(screen.getByTestId("box")).toHaveAttribute("data-ui-ax", "center");
  });

  it("puts flex on the element as data and a raw var, keywords included", () => {
    const { rerender } = render(
      <Box flex={2} data-testid="box">
        x
      </Box>,
    );
    const box = screen.getByTestId("box");
    expect(box).toHaveAttribute("data-ui-flex", "2");
    expect(box.style.getPropertyValue("--props-flex")).toBe("2");

    rerender(
      <Box flex="none" data-testid="box">
        x
      </Box>,
    );
    expect(box).toHaveAttribute("data-ui-flex", "none");
    expect(box.style.getPropertyValue("--props-flex")).toBe("none");
  });

  it("writes a bare data attribute for a toggle that is on", () => {
    render(
      <Box grow wrap evenly={false} data-testid="box">
        x
      </Box>,
    );
    const box = screen.getByTestId("box");
    expect(box).toHaveAttribute("data-ui-grow", "");
    expect(box).toHaveAttribute("data-ui-wrap", "");
    expect(box).not.toHaveAttribute("data-ui-evenly");
    expect(box).not.toHaveAttribute("grow");
    expect(box).not.toHaveAttribute("wrap");
  });

  it("writes a sizing keyword as its data attribute", () => {
    render(
      <Box w="full" maxh="screen" minw={120} data-testid="box">
        x
      </Box>,
    );
    const box = screen.getByTestId("box");
    expect(box).toHaveAttribute("data-ui-w", "full");
    expect(box).toHaveAttribute("data-ui-maxh", "screen");
    expect(box).toHaveAttribute("data-ui-minw", "120");
  });

  it("writes no width or height for w={null} and h={null}", () => {
    render(
      <Box w={null} h={null} data-testid="box">
        x
      </Box>,
    );
    const box = screen.getByTestId("box");
    expect(box).not.toHaveAttribute("data-ui-w");
    expect(box).not.toHaveAttribute("data-ui-h");
    expect(box.style.getPropertyValue("--props-w")).toBe("");
    expect(box.style.getPropertyValue("--props-h")).toBe("");
    expect(box).not.toHaveAttribute("w");
  });

  it("grows to fill its flex parent with grow", () => {
    const { rerender } = render(<Box data-testid="box">x</Box>);
    expect(screen.getByTestId("box")).not.toHaveAttribute("data-ui-grow");

    rerender(
      <Box grow data-testid="box">
        x
      </Box>,
    );
    expect(screen.getByTestId("box")).toHaveAttribute("data-ui-grow", "");
  });

  it("renders as a different element via the render prop", () => {
    render(
      <Box render={<section />} data-testid="box">
        x
      </Box>,
    );
    expect(screen.getByTestId("box").tagName).toBe("SECTION");
  });

  it("merges user className with Box's own", () => {
    render(
      <Box className="custom" data-testid="box">
        x
      </Box>,
    );
    const box = screen.getByTestId("box");
    expect(box).toHaveClass("custom");
    expect(box).toHaveClass(styles["box"]);
  });

  it("merges user style with Box's computed style", () => {
    render(
      <Box p={4} style={{ backgroundColor: "red" }} data-testid="box">
        x
      </Box>,
    );
    const box = screen.getByTestId("box");
    expect(box).toHaveStyle({ backgroundColor: "red" });
    expect(box).toHaveAttribute("data-ui-p", "4");
  });

  it("forwards standard HTML attributes and event handlers", () => {
    const onClick = vi.fn();
    render(
      <Box id="my-box" aria-label="card" onClick={onClick} data-testid="box">
        x
      </Box>,
    );
    const box = screen.getByTestId("box");
    expect(box).toHaveAttribute("id", "my-box");
    expect(box).toHaveAttribute("aria-label", "card");
    box.click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("rounds its corners with the rounded toggle", () => {
    const { rerender } = render(
      <Box rounded data-testid="box">
        x
      </Box>,
    );
    const box = screen.getByTestId("box");
    expect(box).toHaveAttribute("data-ui-rounded", "");
    expect(box).not.toHaveAttribute("rounded");

    rerender(
      <Box rounded={false} data-testid="box">
        x
      </Box>,
    );
    expect(box).not.toHaveAttribute("data-ui-rounded");
  });
});
