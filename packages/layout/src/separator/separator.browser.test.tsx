import "@uiid/tokens/globals.css";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Separator } from "./separator";

/* Separator renders an `hr`, which the browser gives a `0.5em auto` margin.
   The global reset clears it from the lowest layer, so a margin style prop
   still wins. These run in a real browser because happy-dom has no
   user-agent sheet to reset. */
describe("Separator margin", () => {
  it("keeps no user-agent hr margin", () => {
    render(<Separator data-testid="separator" />);
    const style = getComputedStyle(screen.getByTestId("separator"));

    expect(style.marginTop).toBe("0px");
    expect(style.marginBottom).toBe("0px");
    expect(style.marginLeft).toBe("0px");
    expect(style.marginRight).toBe("0px");
  });

  it("lets a margin style prop win over the reset", () => {
    render(<Separator my={1} data-testid="separator" />);
    const style = getComputedStyle(screen.getByTestId("separator"));

    expect(style.marginTop).not.toBe("0px");
    expect(style.marginTop).toBe(style.marginBottom);
  });
});
