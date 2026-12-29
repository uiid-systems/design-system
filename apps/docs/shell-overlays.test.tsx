import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { MainRoot } from "./components/main";
import {
  closePageDetailsOverPage,
  PageDetailsRoot,
  PageDetailsToggle,
} from "./components/page-details";
import { SHELL_MAIN_ID, ShellPage, ShellSkipLink } from "./components/shell";
import {
  Sidebar,
  SidebarInset,
  SidebarOverlayTrigger,
  SidebarProvider,
} from "./navigation/sidebar";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

/** Whether the window is narrow enough for the sidebar to lie over the page. The test page area has no width, so details never has room beside it. */
let narrow = true;

beforeEach(() => {
  narrow = true;
  vi.stubGlobal("matchMedia", () => ({
    get matches() {
      return narrow;
    },
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  // The details choice is module state, and every test here that opens the panel opens it over the page.
  act(() => closePageDetailsOverPage());
  vi.unstubAllGlobals();
});

/** The real shell around a page with details. */
const renderShell = () =>
  render(
    <>
      <ShellSkipLink />
      <SidebarProvider shortcuts={["Control+B"]}>
        <Sidebar>
          <span />
        </Sidebar>
        <SidebarInset>
          <ShellPage>
            <header data-slot="header">
              <SidebarOverlayTrigger />
              <PageDetailsToggle />
            </header>
            <PageDetailsRoot />
            <MainRoot>
              <div id={SHELL_MAIN_ID} tabIndex={-1} />
            </MainRoot>
          </ShellPage>
        </SidebarInset>
      </SidebarProvider>
    </>,
  );

// The docs app type-checks this file without jest-dom's types, so it uses Vitest's own matchers.
const slot = (name: string) =>
  document.querySelector<HTMLElement>(`[data-slot="${name}"]`)!;
const detailsOpen = () => slot("page-details").hasAttribute("data-open");
const sidebarOpen = () => slot("sidebar").hasAttribute("data-overlay-open");
const click = (name: string) => fireEvent.click(slot(name));
// From what has focus, or the body, as a real key press is.
const escape = () =>
  fireEvent.keyDown(document.activeElement ?? document.body, {
    key: "Escape",
  });
const skip = () => fireEvent.click(document.querySelector("a[href^='#']")!);

describe("details over a narrow page", () => {
  it("makes the page inert, and a tap on the scrim gives it back", () => {
    renderShell();
    expect(detailsOpen()).toBe(false);
    expect(slot("main").inert).toBe(false);

    click("page-details-toggle");
    expect(detailsOpen()).toBe(true);
    expect(slot("page-details-scrim").hasAttribute("data-open")).toBe(true);
    expect(slot("main").inert).toBe(true);
    expect(slot("header").inert).toBe(false);

    click("page-details-scrim");
    expect(detailsOpen()).toBe(false);
    expect(slot("main").inert).toBe(false);
  });

  it("stays open under the sidebar until Escape has closed the sidebar", () => {
    renderShell();
    click("page-details-toggle");
    click("sidebar-overlay-trigger");
    expect(sidebarOpen()).toBe(true);

    escape();
    expect(sidebarOpen()).toBe(false);
    expect(detailsOpen()).toBe(true);

    escape();
    expect(detailsOpen()).toBe(false);
  });
});

describe("the skip link, where the page can't take focus", () => {
  it("goes to details when it lies over the page", () => {
    renderShell();
    click("page-details-toggle");
    skip();
    expect(document.activeElement).toBe(slot("page-details"));
  });

  it("goes to the sidebar when that lies over the page, over details too", () => {
    renderShell();
    click("page-details-toggle");
    click("sidebar-overlay-trigger");
    slot("sidebar-overlay-trigger").focus();
    skip();
    expect(document.activeElement).toBe(slot("sidebar").querySelector("nav"));
  });

  it("is left to its own target when nothing covers the page", () => {
    renderShell();
    const event = new MouseEvent("click", { bubbles: true, cancelable: true });
    document.querySelector("a[href^='#']")!.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
  });
});

describe("the sidebar's shortcut in a narrow window", () => {
  it("opens and closes the sidebar over the page, and leaves it expanded for a wide one", () => {
    renderShell();
    fireEvent.keyDown(document, { key: "b", code: "KeyB", ctrlKey: true });
    expect(sidebarOpen()).toBe(true);

    fireEvent.keyDown(document, { key: "b", code: "KeyB", ctrlKey: true });
    expect(sidebarOpen()).toBe(false);
    expect(slot("sidebar").hasAttribute("data-collapsed")).toBe(false);
  });
});
