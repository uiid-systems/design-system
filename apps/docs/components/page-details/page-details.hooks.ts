"use client";

import { useSyncExternalStore } from "react";

/*
 * One value for the whole app, outside React, because the toggle is in the layout and the panel is in the page. It
 * outlives a navigation and not a reload. Only a click or the shortcut sets it.
 *
 * Until the user chooses, details is open wherever the page area has room for both: the docs keep their contents list
 * in it. The server can't measure, so it renders details open, and `shell.module.css` hides an open panel nobody chose
 * where there is no room.
 *
 * One value isn't worth a state library. If the app adds one, this can move into it.
 */
let chosen: boolean | null = null;
const listeners = new Set<() => void>();

/** The page area's width, in rem, below which details takes the page's place. Repeated in `shell.module.css`. */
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

const toggle = () => {
  chosen = !isOpen();
  notify();
};

/**
 * Closes details where it has taken the page's place, so what the reader asked for shows: a link inside it has been
 * followed, or another page has arrived. Beside the page it stays as it is.
 */
export const closePageDetailsOverPage = () => {
  if (chosen !== true || hasRoom()) return;
  chosen = null;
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
  return { open, chosen: isChosen, toggle };
}
