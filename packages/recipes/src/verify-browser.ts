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
 * Waits until React has hydrated the element at `selector`: React keeps its
 * fiber on each DOM node it owns, under a key starting `__reactFiber$`, in
 * production builds too. A click before this does nothing in React.
 */
async function waitForHydration(page: Page, selector = TOGGLE) {
  try {
    await page.waitForFunction(
      (sel) => {
        const el = document.querySelector(sel);
        return (
          el !== null &&
          Object.keys(el).some((key) => key.startsWith("__reactFiber$"))
        );
      },
      selector,
      { timeout: WAIT },
    );
  } catch (error) {
    throw new VerifyFailure(
      `React did not hydrate ${selector} on ${page.url()} within ${WAIT / 1000} seconds.`,
      await describePage(page),
      { cause: error },
    );
  }
}

/** Reads until the value equals `expected` or five seconds pass, then compares as `expectEqual` does. */
async function expectEventually(
  page: Page,
  what: string,
  read: () => Promise<unknown>,
  expected: unknown,
) {
  const deadline = Date.now() + 5000;
  let actual = await read();
  while (
    JSON.stringify(actual) !== JSON.stringify(expected) &&
    Date.now() < deadline
  ) {
    await page.waitForTimeout(100);
    actual = await read();
  }
  await expectEqual(page, what, actual, expected);
}

/** The groups' open state the sidebar saved, from localStorage (sidebar.constants.ts). */
const savedGroups = (page: Page) =>
  page.evaluate(() => {
    try {
      return JSON.parse(localStorage.getItem("uiid-sidebar-groups") ?? "null");
    } catch {
      return "not JSON";
    }
  });

/**
 * The nested starter page, however it was reached: its group open, its item
 * the one current link, and the right breadcrumbs and heading. Each value is
 * read until it settles, since a client-side navigation renders after the
 * URL changes.
 */
async function checkNested(page: Page, how: string) {
  const { group, nested } = STARTER;
  const at = `On ${nested.path} ${how},`;
  await waitFor(
    page,
    CURRENT,
    "visible",
    `${at} a visible current link in the sidebar`,
  );
  await expectEventually(
    page,
    `${at} the group's aria-expanded was`,
    () => page.getAttribute(trigger(group), "aria-expanded"),
    "true",
  );
  await expectEventually(
    page,
    `${at} the sidebar's current links were`,
    () => texts(page, CURRENT),
    [nested.label],
  );
  await expectEventually(
    page,
    `${at} the breadcrumbs were`,
    () => texts(page, CRUMBS),
    nested.crumbs,
  );
  await expectEventually(
    page,
    `${at} the breadcrumbs' aria-current were`,
    () =>
      page.$$eval(CRUMBS, (els) =>
        els.map((el) => el.getAttribute("aria-current")),
      ),
    [...nested.crumbs.slice(1).map(() => null), "page"],
  );
  await expectEventually(
    page,
    `${at} the headings were`,
    () => texts(page, "h1"),
    [nested.label],
  );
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
    try {
      await check(page);
    } catch (error) {
      // The errors the browser reported most likely explain the failure.
      const failure =
        error instanceof VerifyFailure
          ? error
          : new VerifyFailure(
              `A browser check threw ${error instanceof Error ? error.message.split("\n")[0] : String(error)}.`,
            );
      throw new VerifyFailure(
        failure.message,
        [
          ...failure.details,
          ...(errors.length > 0
            ? [
                "the browser reported before this failure:",
                ...errors.map((line) => `  ${line}`),
              ]
            : []),
        ],
        { cause: error },
      );
    }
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
 * The starter: every nav item is in the sidebar; clicking to the nested page
 * navigates without a reload and leaves its group open, its item current and
 * the right breadcrumbs; loading it with its group saved closed does the
 * same; the toggle hides the sidebar; the closed sidebar stays closed across
 * a reload; and the toggle opens it again.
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

      // Readers move by clicking sidebar links, which navigate without a
      // reload: the current link and the breadcrumbs must follow the route.
      await waitForHydration(page, `${SIDEBAR} a[href="/"]`);
      await page.evaluate(() => {
        (window as unknown as Record<string, unknown>).__verifyLoaded = true;
      });
      await page.click(`${SIDEBAR} a[href=${JSON.stringify(nested.path)}]`, {
        timeout: WAIT,
      });
      try {
        await page.waitForURL(`${base}${nested.path}`, { timeout: WAIT });
      } catch (error) {
        throw new VerifyFailure(
          `Clicking the ${JSON.stringify(nested.label)} link on the home page did not reach ${nested.path} within ${WAIT / 1000} seconds.`,
          await describePage(page),
          { cause: error },
        );
      }
      await expectEqual(
        page,
        `After clicking the ${JSON.stringify(nested.label)} link, whether the page was still the one loaded (a client-side navigation) was`,
        await page.evaluate(
          () =>
            (window as unknown as Record<string, unknown>).__verifyLoaded ===
            true,
        ),
        true,
      );
      await checkNested(page, "after clicking its sidebar link");

      // Closed by hand on the home page and saved, so that finding it open
      // on its own page shows the current page's group opens whatever was saved.
      await open(page, `${base}/`);
      await waitForHydration(page, trigger(group));
      await clickUntil(
        page,
        trigger(group),
        `${trigger(group)}[aria-expanded="false"]`,
        `Closing the ${JSON.stringify(group)} group on the home page`,
      );
      await expectEventually(
        page,
        `After closing the ${JSON.stringify(group)} group, the saved groups were`,
        () => savedGroups(page),
        { [group]: false },
      );

      await open(page, `${base}${nested.path}`);
      await waitForHydration(page, trigger(group));
      await checkNested(page, "loaded with its group saved closed");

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
      await waitForHydration(page);
      await waitFor(
        page,
        `${TOGGLE}[aria-expanded="false"]`,
        "attached",
        "The toggle reading closed after a reload",
      );

      // The toggle opens it again, or a reader is left without navigation.
      await clickUntil(
        page,
        TOGGLE,
        `${TOGGLE}[aria-expanded="true"]`,
        "Reopening the sidebar with the toggle",
      );
      await waitFor(
        page,
        SIDEBAR,
        "visible",
        "The sidebar showing again after the toggle reopened it",
      );
      await expectEqual(
        page,
        "After reopening the sidebar, <html data-sidebar> was",
        await page.getAttribute("html", "data-sidebar"),
        null,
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
