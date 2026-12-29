"use client";

import { useState, useSyncExternalStore } from "react";

/**
 * Under this width the sidebar lies over the page instead of beside it. The width is repeated in
 * `sidebar-provider.module.css` and `sidebar.module.css`.
 */
export const SIDEBAR_OVERLAY_QUERY = "(width < 48rem)";

const subscribe = (onChange: () => void) => {
  const query = window.matchMedia?.(SIDEBAR_OVERLAY_QUERY);
  query?.addEventListener("change", onChange);
  return () => query?.removeEventListener("change", onChange);
};

const getSnapshot = () =>
  window.matchMedia?.(SIDEBAR_OVERLAY_QUERY).matches ?? false;

/** The server can't measure the window. The CSS keeps the sidebar off a narrow one until this has. */
const getServerSnapshot = () => false;

/**
 * Whether the window is narrow enough for the sidebar to lie over the page, and whether it is open there. It starts
 * closed and isn't saved: `collapsed` stays the choice for a wide window.
 */
export const useSidebarOverlay = () => {
  const overlay = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const [open, setOverlayOpen] = useState(false);
  // Closed as the window widens, so it isn't open when the window narrows again.
  if (!overlay && open) setOverlayOpen(false);

  return { overlay, overlayOpen: overlay && open, setOverlayOpen };
};
