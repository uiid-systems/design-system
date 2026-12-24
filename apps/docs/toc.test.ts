import { render } from "@testing-library/react";
import { createElement, Fragment } from "react";
import { describe, expect, it } from "vitest";

import { Example } from "./components/docs/example";
import { H2, H3 } from "./components/docs/headings";
import { toSections } from "./components/docs/toc";

/** A page's elements, as MDX builds them from `##`, `###` and `<Example>`. */
const pageElements = () =>
  createElement(
    Fragment,
    null,
    createElement("p", null, "Intro"),
    createElement(H2, null, "Props"),
    createElement(H2, null, "Examples"),
    createElement(Example, { title: "With icon" }),
    createElement(H3, null, "Notes"),
    createElement(Example, null),
  );

describe("toSections", () => {
  it("makes each ## a section, and the ### and titled examples after it its parts", () => {
    expect(toSections(pageElements())).toEqual([
      { id: "props", label: "Props", children: [] },
      {
        id: "examples",
        label: "Examples",
        children: [
          { id: "with-icon", label: "With icon" },
          { id: "notes", label: "Notes" },
        ],
      },
    ]);
  });

  it("reads through the one uncalled component MDX hands the wrapper", () => {
    const MdxContent = () => pageElements();
    expect(
      toSections(createElement(MdxContent)).map((section) => section.id),
    ).toEqual(["props", "examples"]);
  });

  it("does not call a component inside the page", () => {
    const Inner = () => {
      throw new Error("called");
    };
    const page = createElement(
      Fragment,
      null,
      createElement(H2, null, "Props"),
      createElement(Inner),
    );
    expect(toSections(page).map((section) => section.id)).toEqual(["props"]);
  });

  it("lists a part with no section before it as a section", () => {
    expect(toSections(createElement(Example, { title: "Alone" }))).toEqual([
      { id: "alone", label: "Alone", children: [] },
    ]);
  });

  it("gives a page with no headings no sections", () => {
    expect(toSections(createElement("p", null, "Text"))).toEqual([]);
  });

  it("gives each heading the id the heading itself renders, so the links land", () => {
    const [section] = toSections(
      createElement(
        Fragment,
        null,
        createElement(H2, null, "Before and after"),
        createElement(H3, null, "Some notes"),
      ),
    );
    const { container } = render(
      createElement(
        Fragment,
        null,
        createElement(H2, null, "Before and after"),
        createElement(H3, null, "Some notes"),
      ),
    );

    expect(container.querySelector("h2")?.id).toBe(section.id);
    expect(container.querySelector("h3")?.id).toBe(section.children[0].id);
  });

  it("gives a titled example the id the example itself renders", async () => {
    const [section] = toSections(
      createElement(Example, { title: "With icon" }),
    );
    const { container } = render(await Example({ title: "With icon" }));

    expect(container.querySelector('[data-slot="example"]')?.id).toBe(
      section.id,
    );
  });
});
