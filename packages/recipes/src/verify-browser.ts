/**
 * The Chromium half of `pnpm recipes:verify`: what a reader of the app it
 * made would see, checked with headless Playwright. Each check launches its
 * own browser with a fresh profile, so nothing saved by one check reaches the
 * next, and throws a `VerifyFailure` that says what was expected, what was
 * found, and what the page held at the time.
 *
 * Only `verify.ts` imports this, after it has loaded Playwright; the unit
 * tests never do. Selectors are the recipe's `data-slot` attributes and the
 * ARIA state Base UI sets.
 */
import type { BrowserType, Page } from "playwright";

import { EXTRA, STARTER, VerifyFailure } from "./verify-app.ts";

/** How long to wait for one thing to appear or change. */
const WAIT = 10_000;

const SIDEBAR = `[data-slot="sidebar"]`;
const LINKS = `${SIDEBAR} a`;
const CURRENT = `${SIDEBAR} a[aria-current="page"]`;
const GROUPS = `[data-sidebar-group]`;
const trigger = (group: string) =>
  `[data-sidebar-group=${JSON.stringify(group)}] [data-slot="collapsible-trigger"]`;
const CRUMBS = `[data-slot="breadcrumbs"] [data-slot="breadcrumbs-item"]`;
const TOGGLE = `[data-slot="sidebar-toggle"]`;
const CLOSED = `html[data-sidebar="closed"]`;

const texts = (page: Page, selector: string) =>
  page.$$eval(selector, (els) =>
    els.map((el) => (el.textContent ?? "").trim()),
  );

const links = (page: Page) =>
  page.$$eval(LINKS, (els) =>
    els.map((el) => [(el.textContent ?? "").trim(), el.getAttribute("href")]),
  );

/** What the page holds now, for a failure report. */
async function describePage(page: Page): Promise<string[]> {
  try {
    return [
      `the page was ${page.url()}`,
      `<html data-sidebar> was ${JSON.stringify(await page.getAttribute("html", "data-sidebar"))}`,
      `the sidebar's links were ${JSON.stringify(await links(page))}`,
      `the current links were ${JSON.stringify(await texts(page, CURRENT))}`,
      `the groups' aria-expanded were ${JSON.stringify(
        await page.$$eval(
          `${GROUPS} [data-slot="collapsible-trigger"]`,
          (els) => els.map((el) => el.getAttribute("aria-expanded")),
        ),
      )}`,
      `the breadcrumbs were ${JSON.stringify(await texts(page, CRUMBS))}`,
      `the headings were ${JSON.stringify(await texts(page, "h1"))}`,
    ];
  } catch (error) {
    return [`the page could not be read (${String(error)})`];
  }
}

async function expectEqual(
  page: Page,
  what: string,
  actual: unknown,
  expected: unknown,
) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new VerifyFailure(
      `${what} ${JSON.stringify(actual)}, not ${JSON.stringify(expected)}.`,
      await describePage(page),
    );
  }
}

async function open(page: Page, url: string) {
  const response = await page.goto(url, {
    waitUntil: "networkidle",
    timeout: 30_000,
  });
  const status = response?.status();
  if (status !== 200) {
    throw new VerifyFailure(
      `${url} answered ${status ?? "nothing"}, not 200.`,
      await describePage(page),
    );
  }
}

async function waitFor(
  page: Page,
  selector: string,
  state: "attached" | "visible" | "hidden",
  what: string,
  timeout = WAIT,
) {
  try {
    await page.waitForSelector(selector, { state, timeout });
  } catch (error) {
    throw new VerifyFailure(
      `${what} did not happen within ${timeout / 1000} seconds (waited for ${selector} to be ${state}).`,
      await describePage(page),
      { cause: error },
    );
  }
}

/**
 * Clicks until `until` matches. A click that lands before React hydrates
 * does nothing, so it is tried up to three times; a click that worked is
 * never repeated, because each try first waits three seconds for `until`.
 */
async function clickUntil(
  page: Page,
  selector: string,
  until: string,
  what: string,
) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    await page.click(selector, { timeout: WAIT });
    try {
      await page.waitForSelector(until, { state: "attached", timeout: 3000 });
      return;
    } catch {
      // Not hydrated yet, most likely; try again.
    }
  }
  throw new VerifyFailure(
    `${what} did not happen after three clicks on ${selector} (waited for ${until}).`,
    await describePage(page),
  );
}

/** Runs `check` in a fresh browser, failing on any page error or console error. */
async function withPage(
  chromium: BrowserType,
  check: (page: Page) => Promise<void>,
) {
  const browser = await chromium.launch();
  try {
    // Reduced motion makes the sidebar snap rather than slide.
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    const errors: string[] = [];
    page.on("pageerror", (error) =>
      errors.push(`page error: ${error.message}`),
    );
    page.on("console", (message) => {
      if (message.type() === "error") {
        errors.push(`console error on ${page.url()}: ${message.text()}`);
      }
    });
    await check(page);
    if (errors.length > 0) {
      throw new VerifyFailure(
        `The browser reported ${errors.length} error${errors.length === 1 ? "" : "s"} while the checks ran.`,
        errors,
      );
    }
  } finally {
    await browser.close();
  }
}

/** Launches Chromium once and closes it, before anything is deleted. */
export async function preflight(chromium: BrowserType): Promise<string> {
  let version: string;
  try {
    const browser = await chromium.launch();
    version = browser.version();
    await browser.close();
  } catch (error) {
    throw new VerifyFailure(
      `Playwright could not launch Chromium (${error instanceof Error ? error.message.split("\n")[0] : String(error)}): run pnpm exec playwright install chromium at the repo root.`,
      [],
      { cause: error },
    );
  }
  return `Chromium ${version} launches headless`;
}

/**
 * The starter: every nav item is in the sidebar; the nested page has its
 * group open, its item current and the right breadcrumbs; the toggle hides
 * the sidebar; and the closed sidebar stays closed across a reload.
 */
export const checkStarter =
  (chromium: BrowserType) =>
  (base: string): Promise<void> =>
    withPage(chromium, async (page) => {
      const { group, nested } = STARTER;

      await open(page, `${base}/`);
      await expectEqual(
        page,
        "On the home page, the sidebar's links were",
        await links(page),
        STARTER.links,
      );
      await expectEqual(
        page,
        "On the home page, the sidebar's groups were",
        await page.$$eval(GROUPS, (els) =>
          els.map((el) => el.getAttribute("data-sidebar-group")),
        ),
        [group],
      );

      // Closed by hand here, so that finding it open on its own page shows
      // the group of the current page opens whatever was saved.
      await clickUntil(
        page,
        trigger(group),
        `${trigger(group)}[aria-expanded="false"]`,
        `Closing the ${JSON.stringify(group)} group on the home page`,
      );

      await open(page, `${base}${nested.path}`);
      await waitFor(
        page,
        CURRENT,
        "visible",
        `On ${nested.path}, a visible current link in the sidebar`,
      );
      await expectEqual(
        page,
        `On ${nested.path}, the group's aria-expanded was`,
        await page.getAttribute(trigger(group), "aria-expanded"),
        "true",
      );
      await expectEqual(
        page,
        `On ${nested.path}, the sidebar's current links were`,
        await texts(page, CURRENT),
        [nested.label],
      );
      await expectEqual(
        page,
        `On ${nested.path}, the breadcrumbs were`,
        await texts(page, CRUMBS),
        nested.crumbs,
      );
      await expectEqual(
        page,
        `On ${nested.path}, the breadcrumbs' aria-current were`,
        await page.$$eval(CRUMBS, (els) =>
          els.map((el) => el.getAttribute("aria-current")),
        ),
        [...nested.crumbs.slice(1).map(() => null), "page"],
      );
      await expectEqual(
        page,
        `On ${nested.path}, the headings were`,
        await texts(page, "h1"),
        [nested.label],
      );

      await waitFor(page, SIDEBAR, "visible", "The sidebar showing");
      await clickUntil(
        page,
        TOGGLE,
        CLOSED,
        "Closing the sidebar with the toggle",
      );
      await waitFor(
        page,
        SIDEBAR,
        "hidden",
        "The sidebar hiding after the toggle closed it",
      );
      await expectEqual(
        page,
        "After closing the sidebar, the toggle's aria-expanded was",
        await page.getAttribute(TOGGLE, "aria-expanded"),
        "false",
      );

      await page.reload({ waitUntil: "networkidle" });
      await waitFor(
        page,
        CLOSED,
        "attached",
        "The sidebar staying closed after a reload",
        1000,
      );
      await waitFor(
        page,
        SIDEBAR,
        "hidden",
        "The sidebar staying hidden after a reload",
      );
      await waitFor(
        page,
        `${TOGGLE}[aria-expanded="false"]`,
        "attached",
        "The toggle reading closed after a reload",
      );
    });

/** The page verify added: in the sidebar after the starter's, current, with the right breadcrumbs. */
export const checkAdded =
  (chromium: BrowserType) =>
  (base: string): Promise<void> =>
    withPage(chromium, async (page) => {
      await open(page, `${base}${EXTRA.path}`);
      await expectEqual(
        page,
        `On ${EXTRA.path}, the sidebar's links were`,
        await links(page),
        EXTRA.links,
      );
      await expectEqual(
        page,
        `On ${EXTRA.path}, the sidebar's current links were`,
        await texts(page, CURRENT),
        [EXTRA.label],
      );
      await expectEqual(
        page,
        `On ${EXTRA.path}, the breadcrumbs were`,
        await texts(page, CRUMBS),
        EXTRA.crumbs,
      );
      await expectEqual(
        page,
        `On ${EXTRA.path}, the headings were`,
        await texts(page, "h1"),
        [EXTRA.label],
      );
    });
