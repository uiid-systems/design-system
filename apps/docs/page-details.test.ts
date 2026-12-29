import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/** The page area's width, in px. The rem is 16px, so the panel and the page both fit from 704px. */
let pageWidth = 1000;
let resized: Array<() => void> = [];

/** The hook, loaded fresh: the choice it holds is module state. */
const load = async () => {
  vi.resetModules();
  return import("./components/page-details/page-details.hooks");
};

const resizeTo = (width: number) =>
  act(() => {
    pageWidth = width;
    resized.forEach((callback) => callback());
  });

beforeEach(() => {
  pageWidth = 1000;
  resized = [];
  document.documentElement.style.fontSize = "16px";

  const page = document.createElement("div");
  page.dataset.slot = "shell-page";
  Object.defineProperty(page, "clientWidth", { get: () => pageWidth });
  document.body.append(page);

  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(private callback: () => void) {}
      observe() {
        resized.push(this.callback);
      }
      disconnect() {
        resized = resized.filter((callback) => callback !== this.callback);
      }
    },
  );
});

afterEach(() => {
  document.body.replaceChildren();
  vi.unstubAllGlobals();
});

describe("usePageDetails", () => {
  it("is open by default where the page area has room, and closed where it has not", async () => {
    const { usePageDetails } = await load();
    const { result } = renderHook(() => usePageDetails());
    expect(result.current).toMatchObject({ open: true, chosen: false });

    resizeTo(600);
    expect(result.current).toMatchObject({ open: false, chosen: false });

    resizeTo(704);
    expect(result.current.open).toBe(true);
  });

  it("keeps what the reader chose when the page area changes width", async () => {
    const { usePageDetails } = await load();
    const { result } = renderHook(() => usePageDetails());

    act(() => result.current.toggle());
    expect(result.current).toMatchObject({ open: false, chosen: true });

    resizeTo(600);
    resizeTo(1000);
    expect(result.current).toMatchObject({ open: false, chosen: true });
  });

  it("toggles from the state on screen, on a narrow page too", async () => {
    pageWidth = 600;
    const { usePageDetails } = await load();
    const { result } = renderHook(() => usePageDetails());
    expect(result.current.open).toBe(false);

    act(() => result.current.toggle());
    expect(result.current).toMatchObject({ open: true, chosen: true });
  });
});

describe("a panel reopened beside a wide page", () => {
  it("is back on the default, so it gives way when the page gets narrow", async () => {
    const { usePageDetails } = await load();
    const { result } = renderHook(() => usePageDetails());
    act(() => result.current.toggle());
    act(() => result.current.toggle());
    expect(result.current).toMatchObject({ open: true, chosen: false });

    resizeTo(600);
    expect(result.current.open).toBe(false);
  });
});

describe("a panel over a narrow page", () => {
  const addPart = (slot: string) => {
    const part = document.createElement("div");
    part.dataset.slot = slot;
    document.querySelector('[data-slot="shell-page"]')!.append(part);
    return part;
  };

  it("is over the page only where the reader opened it without room beside it", async () => {
    const { usePageDetails } = await load();
    const { result } = renderHook(() => usePageDetails());
    expect(result.current.over).toBe(false);

    resizeTo(600);
    expect(result.current.over).toBe(false);

    act(() => result.current.toggle());
    expect(result.current.over).toBe(true);

    resizeTo(1000);
    expect(result.current.over).toBe(false);
  });

  it("makes the page's parts inert, and gives them back when it closes", async () => {
    pageWidth = 600;
    const panel = addPart("page-details");
    panel.id = "details";
    const main = addPart("main");
    const header = addPart("header");

    const { usePageDetails, usePageDetailsOverPage } = await load();
    const { result } = renderHook(() => {
      const details = usePageDetails();
      usePageDetailsOverPage(details.over, "details");
      return details;
    });
    expect(main.inert).toBe(false);

    act(() => result.current.toggle());
    expect(main.inert).toBe(true);
    expect(header.inert).toBe(false);
    expect(panel.inert).toBe(false);

    act(() => result.current.toggle());
    expect(main.inert).toBe(false);
  });

  it("closes on Escape, and puts focus on the toggle", async () => {
    pageWidth = 600;
    addPart("page-details").id = "details";
    const toggle = document.createElement("button");
    toggle.setAttribute("aria-controls", "details");
    document.body.append(toggle);

    const { usePageDetails, usePageDetailsOverPage } = await load();
    const { result } = renderHook(() => {
      const details = usePageDetails();
      usePageDetailsOverPage(details.over, "details");
      return details;
    });
    act(() => result.current.toggle());

    act(() => {
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    });
    expect(result.current).toMatchObject({ open: false, over: false });
    expect(document.activeElement).toBe(toggle);
  });
});

describe("closePageDetailsOverPage", () => {
  it("closes a panel the reader opened over a narrow page", async () => {
    pageWidth = 600;
    const { usePageDetails, closePageDetailsOverPage } = await load();
    const { result } = renderHook(() => usePageDetails());
    act(() => result.current.toggle());
    expect(result.current.open).toBe(true);

    act(() => closePageDetailsOverPage());
    expect(result.current).toMatchObject({ open: false, chosen: false });
  });

  it("leaves a panel beside a wide page as it is, open or closed", async () => {
    const { usePageDetails, closePageDetailsOverPage } = await load();
    const { result } = renderHook(() => usePageDetails());

    act(() => closePageDetailsOverPage());
    expect(result.current).toMatchObject({ open: true, chosen: false });

    act(() => result.current.toggle());
    act(() => result.current.toggle());
    act(() => closePageDetailsOverPage());
    expect(result.current).toMatchObject({ open: true, chosen: false });
  });

  it("leaves a panel the reader closed on a narrow page closed", async () => {
    pageWidth = 600;
    const { usePageDetails, closePageDetailsOverPage } = await load();
    const { result } = renderHook(() => usePageDetails());
    act(() => result.current.toggle());
    act(() => result.current.toggle());

    act(() => closePageDetailsOverPage());
    expect(result.current).toMatchObject({ open: false, chosen: false });
  });
});

describe("useKeepFocusVisible", () => {
  const setup = async () => setupWith((await load()).useKeepFocusVisible);

  const setupWith = async (
    useKeepFocusVisible: (open: boolean, fallback: () => void) => void,
  ) => {
    const panel = document.createElement("aside");
    const link = document.createElement("a");
    link.href = "#props";
    panel.append(link);
    document.body.append(panel);

    const fallback = vi.fn();
    const hook = renderHook(({ open }) => useKeepFocusVisible(open, fallback), {
      initialProps: { open: true },
    });
    return { panel, link, fallback, ...hook };
  };

  it("moves focus to the fallback when the panel closes under it", async () => {
    const { panel, link, fallback, rerender } = await setup();
    link.focus();

    // What the browser does to focus inside a panel that turns inert.
    panel.toggleAttribute("inert", true);
    link.blur();
    rerender({ open: false });

    expect(fallback).toHaveBeenCalledTimes(1);
  });

  it("leaves focus alone when it is still on something visible", async () => {
    const { link, fallback, rerender } = await setup();
    link.focus();
    rerender({ open: false });

    expect(fallback).not.toHaveBeenCalled();
  });

  it("does nothing after a click cleared focus on purpose", async () => {
    const { panel, link, fallback, rerender } = await setup();
    link.focus();
    document.dispatchEvent(new Event("pointerdown"));
    panel.toggleAttribute("inert", true);
    link.blur();
    rerender({ open: false });

    expect(fallback).not.toHaveBeenCalled();
  });

  it("leaves focus to follow a contents link that closed the panel", async () => {
    pageWidth = 600;
    const { usePageDetails, closePageDetailsOverPage } = await load();
    const details = renderHook(() => usePageDetails());
    act(() => details.result.current.toggle());

    const { panel, link, fallback, rerender } = await setupWith(
      (await import("./components/page-details/page-details.hooks"))
        .useKeepFocusVisible,
    );
    link.focus();
    act(() => closePageDetailsOverPage());
    panel.toggleAttribute("inert", true);
    link.blur();
    rerender({ open: false });

    expect(fallback).not.toHaveBeenCalled();
  });
});
