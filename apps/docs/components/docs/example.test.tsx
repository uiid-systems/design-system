import { render, screen } from "@testing-library/react";
import { afterAll, describe, expect, it, vi } from "vitest";

import { Example } from "./example";

// `getExampleSource` finds examples files from the working directory, which is
// the docs app under `next build` but the repo root under Vitest. It resolves
// the path when the module loads, so the working directory is set before that.
const cwd = vi.hoisted(() =>
  vi.spyOn(process, "cwd").mockReturnValue(`${import.meta.dirname}/../..`),
);

afterAll(() => {
  cwd.mockRestore();
});

// The docs app type-checks this file under `next build`, which has no jest-dom
// matcher types, so these assertions use Vitest's own matchers only.
//
// Calling the async component as a function renders it in one tree, against
// package source. It does not cross the server-to-client prop boundary or use
// built `dist`; `pnpm run build --filter=docs` and example.bundle.test.ts cover those.
const renderExample = async (props: Parameters<typeof Example>[0]) =>
  render(await Example(props));

const slot = (container: HTMLElement, name: string) =>
  container.querySelector(`[data-slot='${name}']`);

describe("Example", () => {
  it("renders the example inside CodePreview with server-highlighted code", async () => {
    const { container } = await renderExample({
      of: "buttons/button",
      name: "Default",
      children: <p>live</p>,
    });

    expect(slot(container, "code-preview-canvas")?.textContent).toBe("live");
    expect(screen.getByRole("button", { name: /show code/i })).toBeTruthy();
    // Highlighted on the server: the panel already holds Shiki's markup.
    const panel = slot(container, "code-preview-panel");
    expect(panel?.querySelector(".shiki")).not.toBeNull();
  });

  it("leaves the canvas at CodePreview's default alignment", async () => {
    const { container } = await renderExample({
      of: "buttons/button",
      name: "Default",
      children: <p>live</p>,
    });

    // CodePreview centres the canvas in its CSS module; an `ax` or `ay`
    // override would show as a `data-ui-ax` or `data-ui-ay` attribute.
    const canvas = slot(container, "code-preview-canvas");
    expect(canvas).not.toBeNull();
    expect(canvas!.hasAttribute("data-ui-ax")).toBe(false);
    expect(canvas!.hasAttribute("data-ui-ay")).toBe(false);
  });

  it("renders the framed canvas alone when there is no source", async () => {
    const { container } = await renderExample({
      children: <p>live</p>,
    });

    expect(slot(container, "code-preview")).not.toBeNull();
    expect(slot(container, "code-preview-canvas")?.textContent).toBe("live");
    expect(screen.queryByRole("button", { name: /show code/i })).toBeNull();
    expect(container.querySelector("pre")).toBeNull();
  });

  it("passes resettable through to CodePreview", async () => {
    await renderExample({
      of: "buttons/button",
      name: "Default",
      resettable: true,
      children: <p>live</p>,
    });

    expect(screen.getByRole("button", { name: "Reset preview" })).toBeTruthy();
  });

  it("renders no reset button by default", async () => {
    await renderExample({
      of: "buttons/button",
      name: "Default",
      children: <p>live</p>,
    });

    expect(screen.queryByRole("button", { name: "Reset preview" })).toBeNull();
  });
});
