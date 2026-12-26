import { prerender } from "react-dom/static";
import { afterAll, describe, expect, it, vi } from "vitest";

import * as ButtonExamples from "../../../../packages/buttons/src/button/button.examples";
import ButtonPage from "../../app/(components)/buttons/button/page";
import { ComponentPage } from "./component-page";

// The page finds READMEs and examples files from the working directory, which
// is the docs app under `next build` but the repo root under Vitest. It
// resolves them when the modules load, so the working directory is set first.
const cwd = vi.hoisted(() =>
  vi.spyOn(process, "cwd").mockReturnValue(`${import.meta.dirname}/../..`),
);

afterAll(() => {
  cwd.mockRestore();
});

// The page nests async components, which only a server renderer resolves.
// `prerender` waits for all of them, as the static build does. The docs app
// type-checks this file without jest-dom's types, so it uses Vitest's own matchers.
const renderPage = async (page: React.ReactElement) => {
  // A failed render rejects with its error, so React need not log it as well.
  const { prelude } = await prerender(page, { onError: () => {} });
  const container = document.createElement("div");
  container.innerHTML = await new Response(prelude).text();
  return container;
};

/** The Button README's headings and example markers, in order, as the page should show them. */
const BUTTON_EXAMPLES = [
  ["variants", "Variants"],
  ["colors", "Colors"],
  ["sizes", "Sizes"],
  ["shapes", "Shapes"],
  ["with-an-icon", "WithIcon"],
  ["tooltip", "WithTooltip"],
  ["loading", "Loading"],
  ["disabled", "DisabledWithReason"],
  ["full-width", "Fullwidth"],
  ["as-a-link", "Polymorphic"],
];

describe("ComponentPage", () => {
  it("turns a link to another component's README into that component's route", async () => {
    const page = await renderPage(<ButtonPage />);
    const links = [...page.querySelectorAll("[data-slot='markdown-page'] a")];

    const toggleButton = links.find(
      (link) => link.textContent === "ToggleButton",
    );
    expect(toggleButton?.getAttribute("href")).toBe("/buttons/toggle-button");
    // A link that is not to a README keeps its target.
    const baseUi = links.find((link) => link.textContent === "Base UI Button");
    expect(baseUi?.getAttribute("href")).toBe(
      "https://base-ui.com/react/components/button",
    );
  });

  it("puts each live example under its heading, in marker order", async () => {
    // Each example is swapped for its own name, so the canvas says which one it is.
    const examples = Object.fromEntries(
      Object.keys(ButtonExamples).map((name) => [name, () => name]),
    );
    const page = await renderPage(
      <ComponentPage of="buttons/button" examples={examples} />,
    );

    let heading = "";
    const placed: string[][] = [];
    for (const element of page.querySelectorAll(
      "h2, h3, [data-slot='code-preview-canvas']",
    )) {
      if (element.matches("h2, h3")) heading = element.id;
      else placed.push([heading, element.textContent]);
    }
    expect(placed).toEqual(BUTTON_EXAMPLES);
  });

  it("throws on a marker that names an example the module does not export", async () => {
    const { Colors: _, ...examples } = ButtonExamples;

    await expect(
      renderPage(<ComponentPage of="buttons/button" examples={examples} />),
    ).rejects.toThrow(
      'packages/buttons/src/button/README.md places an example named "Colors"',
    );
  });
});
