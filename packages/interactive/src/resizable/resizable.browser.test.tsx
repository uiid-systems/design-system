import "@uiid/tokens/globals.css";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";

import { Resizable } from "./resizable";
import { ResizableHandle, ResizablePanel } from "./subcomponents";

/* These run in a real browser: panel sizes come from layout, which happy-dom
   does not compute, so it cannot show that a panel actually resizes. */
const width = (text: string) =>
  screen
    .getByText(text)
    .closest('[data-slot="resizable-panel"]')!
    .getBoundingClientRect().width;

describe("Resizable resizing", () => {
  beforeEach(() => {
    render(
      <div style={{ width: 400, height: 200 }}>
        <Resizable orientation="horizontal">
          <ResizablePanel defaultSize="50%">One</ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize="50%">Two</ResizablePanel>
        </Resizable>
      </div>,
    );
  });

  it("splits the space evenly to start", () => {
    expect(width("One")).toBeCloseTo(width("Two"), 0);
  });

  it("moves with the arrow keys", async () => {
    const before = width("One");
    screen.getByRole("separator").focus();

    await userEvent.keyboard("{ArrowRight}");
    await expect.poll(() => width("One")).toBeGreaterThan(before);

    await userEvent.keyboard("{ArrowLeft}{ArrowLeft}");
    await expect.poll(() => width("One")).toBeLessThan(before);
  });

  it("follows the pointer when the handle is dragged", async () => {
    const before = width("One");

    await userEvent.dragAndDrop(
      screen.getByRole("separator"),
      screen.getByText("Two").closest('[data-slot="resizable-panel"]')!,
      { targetPosition: { x: 100, y: 100 } },
    );

    await expect.poll(() => width("One")).toBeGreaterThan(before + 50);
    expect(width("Two")).toBeLessThan(before - 50);
  });
});
