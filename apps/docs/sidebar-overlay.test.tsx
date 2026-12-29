import { readFileSync } from "node:fs";
import path from "node:path";

import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  Sidebar,
  SidebarContent,
  SidebarInset,
  SidebarItem,
  SidebarOverlayTrigger,
  SidebarProvider,
  SidebarToggle,
} from "./navigation/sidebar";
import { SIDEBAR_OVERLAY_QUERY } from "./navigation/sidebar/provider/useSidebarOverlay";

/** Whether the window is narrow enough for the sidebar to lie over the page. */
let narrow = true;
let changed: Array<() => void> = [];

const resizeTo = (next: boolean) =>
  act(() => {
    narrow = next;
    changed.forEach((callback) => callback());
  });

beforeEach(() => {
  narrow = true;
  changed = [];
  vi.stubGlobal("matchMedia", () => ({
    get matches() {
      return narrow;
    },
    addEventListener: (_: string, callback: () => void) => {
      changed.push(callback);
    },
    removeEventListener: (_: string, callback: () => void) => {
      changed = changed.filter((other) => other !== callback);
    },
  }));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

const renderShell = () =>
  render(
    <SidebarProvider shortcuts={false}>
      <Sidebar>
        <SidebarToggle />
        <SidebarContent>
          <SidebarItem id="home" label="Home" render={<a href="#home" />} />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <SidebarOverlayTrigger />
      </SidebarInset>
    </SidebarProvider>,
  );

// The docs app type-checks this file without jest-dom's types, so it uses Vitest's own matchers.
const slot = (name: string) =>
  document.querySelector<HTMLElement>(`[data-slot="${name}"]`)!;
// By its slot: the test window is wide, so the CSS that hides the trigger there keeps it from a query by role.
const trigger = () => slot("sidebar-overlay-trigger");
const open = () => fireEvent.click(trigger());

const has = (name: string, attribute: string) =>
  slot(name).hasAttribute(attribute);

describe("the sidebar over the page, in a narrow window", () => {
  it("starts closed, with no rail", () => {
    renderShell();
    expect(has("sidebar", "data-overlay-open")).toBe(false);
    expect(has("sidebar", "data-collapsed")).toBe(false);
    expect(has("sidebar-inset", "inert")).toBe(false);
    expect(trigger().getAttribute("aria-label")).toBe("Open sidebar");
    expect(trigger().getAttribute("aria-expanded")).toBe("false");
  });

  it("opens from the header's trigger, takes focus and makes the page inert", () => {
    renderShell();
    open();
    expect(has("sidebar", "data-overlay-open")).toBe(true);
    expect(has("sidebar-provider", "data-overlay-open")).toBe(true);
    expect(has("sidebar-inset", "inert")).toBe(true);
    expect(document.activeElement).toBe(
      screen.getByRole("navigation", { name: "Main" }),
    );
  });

  it("closes on Escape and gives focus back to the trigger", () => {
    renderShell();
    open();
    fireEvent.keyDown(document.activeElement!, { key: "Escape" });
    expect(has("sidebar", "data-overlay-open")).toBe(false);
    expect(has("sidebar-inset", "inert")).toBe(false);
    expect(document.activeElement).toBe(trigger());
  });

  it("leaves Escape to a popup outside the sidebar", () => {
    renderShell();
    open();
    const popup = document.createElement("button");
    document.body.append(popup);
    fireEvent.keyDown(popup, { key: "Escape" });
    expect(has("sidebar", "data-overlay-open")).toBe(true);
    popup.remove();
  });

  it("closes on a tap on the scrim", () => {
    renderShell();
    open();
    fireEvent.click(slot("sidebar-scrim"));
    expect(has("sidebar", "data-overlay-open")).toBe(false);
  });

  it("closes when a link in it is followed", () => {
    renderShell();
    open();
    fireEvent.click(slot("sidebar").querySelector("a[href]")!);
    expect(has("sidebar", "data-overlay-open")).toBe(false);
  });

  it("closes from its own toggle, without collapsing the sidebar for a wide window", () => {
    renderShell();
    open();
    fireEvent.click(slot("sidebar-toggle"));
    expect(has("sidebar", "data-overlay-open")).toBe(false);

    resizeTo(false);
    expect(has("sidebar", "data-collapsed")).toBe(false);
  });

  it("is closed again after the window has widened and narrowed", () => {
    renderShell();
    open();
    resizeTo(false);
    expect(has("sidebar-inset", "inert")).toBe(false);
    resizeTo(true);
    expect(has("sidebar", "data-overlay-open")).toBe(false);
  });
});

describe("a sidebar collapsed in a wide window", () => {
  it("has no rail over a narrow one, and is collapsed again when the window widens", () => {
    narrow = false;
    renderShell();
    fireEvent.click(slot("sidebar-toggle"));
    expect(has("sidebar", "data-collapsed")).toBe(true);

    resizeTo(true);
    expect(has("sidebar", "data-collapsed")).toBe(false);
    expect(has("sidebar-provider", "data-collapsed")).toBe(false);

    resizeTo(false);
    expect(has("sidebar", "data-collapsed")).toBe(true);
  });
});

describe("the width under which the sidebar lies over the page", () => {
  const read = (file: string) =>
    readFileSync(path.join(import.meta.dirname, file), "utf8");
  /** Every `(width < x)` and `(width >= x)` a stylesheet asks about. */
  const widths = (css: string) =>
    [...css.matchAll(/\(width (?:<|>=) ([\d.]+rem)\)/g)].map(
      (match) => match[1],
    );
  const width = /\(width < ([\d.]+rem)\)/.exec(SIDEBAR_OVERLAY_QUERY)?.[1];

  it.each([
    "navigation/sidebar/sidebar/sidebar.module.css",
    "navigation/sidebar/provider/sidebar-provider.module.css",
  ])("is the script's in %s", (file) => {
    const found = widths(read(file));
    expect(width).toBeDefined();
    expect(found.length).toBeGreaterThan(0);
    expect(new Set(found)).toEqual(new Set([width]));
  });
});

describe("the sidebar beside the page, in a wide window", () => {
  it("collapses to the rail from its toggle, as before", () => {
    narrow = false;
    renderShell();
    fireEvent.click(slot("sidebar-toggle"));
    expect(has("sidebar", "data-collapsed")).toBe(true);
    expect(has("sidebar", "data-overlay-open")).toBe(false);
    expect(has("sidebar-inset", "inert")).toBe(false);
  });
});
