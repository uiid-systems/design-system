"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

/*
 * One value for the whole app, outside React, because the toggle is in the layout and the panel is in the page. It
 * outlives a navigation and not a reload. Only a click or the shortcut sets it.
 *
 * Until the user chooses, details is open wherever the page area has room for both: the docs keep their contents list
 * in it on a narrow window. The server can't measure, so it renders details open, and `shell.module.css` hides an open panel nobody chose
 * where there is no room.
 *
 * One value isn't worth a state library. If the app adds one, this can move into it.
 */
let chosen: boolean | null = null;
const listeners = new Set<() => void>();

/** The page area's width, in rem, below which details lies over the page instead of beside it. Repeated in `shell.module.css`. */
const MIN_WIDTH_FOR_BOTH = 44;

const hasRoom = () => {
  const page = document.querySelector('[data-slot="shell-page"]');
  if (!page) return true;
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  return page.clientWidth >= MIN_WIDTH_FOR_BOTH * rem;
};

const notify = () => listeners.forEach((listener) => listener());

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  // The default follows the room there is. The sidebar changes that as well as the window, so the page area itself is
  // watched, not the window.
  const page = document.querySelector('[data-slot="shell-page"]');
  const observer = new ResizeObserver(listener);
  if (page) observer.observe(page);
  return () => {
    listeners.delete(listener);
    observer.disconnect();
  };
};

const isOpen = () => chosen ?? hasRoom();

/**
 * A choice that is only the default for the room there is isn't kept as one. Reopened beside a wide page, details still
 * gives way when the page gets narrow, and doesn't lie over it.
 */
const toggle = () => {
  const next = !isOpen();
  chosen = next === hasRoom() ? null : next;
  notify();
};

/** What last had focus, for `useKeepFocusVisible`. */
let lastFocused: Element | null = null;

/**
 * Closes details where it lies over the page, so what the reader asked for shows: a link inside it has been
 * followed, or another page has arrived. Beside the page it stays as it is.
 */
export const closePageDetailsOverPage = () => {
  if (chosen !== true || hasRoom()) return;
  chosen = null;
  // The reader went somewhere on purpose, so focus is left to follow them there and not pulled back to the toggle.
  lastFocused = null;
  notify();
};

/** Whether details is open, on every page that has one, and whether the user chose that. */
export function usePageDetails() {
  const open = useSyncExternalStore(subscribe, isOpen, () => true);
  const isChosen = useSyncExternalStore(
    subscribe,
    () => chosen !== null,
    () => false,
  );
  // Open where the page has no room beside it, which only the reader's choice does: there it lies over the page.
  const over = useSyncExternalStore(
    subscribe,
    () => chosen === true && !hasRoom(),
    () => false,
  );
  return { open, chosen: isChosen, over, toggle };
}

/** The page's parts under the panel. Depends on the slots `page-banner`, `main` and `page-footer`. */
const PAGE_PARTS =
  ':scope > :is([data-slot="page-banner"], [data-slot="main"], [data-slot="page-footer"])';

/**
 * While details lies over the page it works as a dialog: the page's parts are inert, so Tab stays in the panel and the
 * header, and Escape closes it. `panelId` finds the page's parts, which are the panel's siblings.
 */
export function usePageDetailsOverPage(over: boolean, panelId: string) {
  useEffect(() => {
    if (!over) return;
    const parts =
      document
        .getElementById(panelId)
        ?.parentElement?.querySelectorAll<HTMLElement>(PAGE_PARTS) ?? [];
    parts.forEach((part) => {
      part.inert = true;
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      // The sidebar lies open over the panel, and this Escape is for it.
      if (document.getElementById(panelId)?.closest("[inert]")) return;
      toggle();
      // Focus may be in the panel, which is about to go. The toggle is always there.
      document
        .querySelector<HTMLElement>(`[aria-controls="${panelId}"]`)
        ?.focus();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      parts.forEach((part) => {
        part.inert = false;
      });
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [over, panelId]);
}

/**
 * Keeps focus on something the reader can see. The panel can close under focus, and where it lies over the page the
 * page goes inert under focus. A shortcut, the sidebar or the window can each cause that, and the browser then drops focus
 * to the top of the document. This puts it on `fallback`, the toggle, which is always there.
 */
export function useKeepFocusVisible(open: boolean, fallback: () => void) {
  const check = useRef(() => {});

  useEffect(() => {
    check.current = () => {
      const focused = document.activeElement;
      if (focused && focused !== document.body) return;
      const was = lastFocused;
      if (!was?.isConnected) return;
      const hidden =
        was.closest("[inert]") !== null ||
        getComputedStyle(was).visibility === "hidden";
      if (hidden) fallback();
    };
  });

  useEffect(() => {
    const onFocus = () => {
      lastFocused = document.activeElement;
    };
    // A click on plain text clears focus on purpose, so there is nothing to keep.
    const onPointer = () => {
      lastFocused = null;
    };

    const page = document.querySelector('[data-slot="shell-page"]');
    const observer = new ResizeObserver(() =>
      requestAnimationFrame(() => check.current()),
    );
    if (page) observer.observe(page);
    document.addEventListener("focusin", onFocus);
    document.addEventListener("pointerdown", onPointer);

    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  // The panel has just opened or closed.
  useEffect(() => {
    check.current();
  }, [open]);
}
