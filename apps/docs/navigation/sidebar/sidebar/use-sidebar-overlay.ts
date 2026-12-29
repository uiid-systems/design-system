"use client";

import { useEffect, useRef, type MouseEvent } from "react";

import { usePagePanels } from "../provider/PagePanelsContext";
import { useSidebar } from "../provider/useSidebar";

const SIDEBAR = '[data-slot="sidebar"]';
const TRIGGER = '[data-slot="sidebar-overlay-trigger"]';

/**
 * What the sidebar does while it lies over the page, where it works as a dialog: focus goes into it as it opens and
 * back to its trigger as it closes, and Escape, a tap on the scrim and following a link all close it. `SidebarInset`
 * makes the page inert meanwhile, so Tab can't reach it. `Sidebar` calls this.
 */
export const useSidebarOverlayDismiss = () => {
  const { overlayOpen, setOverlayOpen } = useSidebar();
  const { outlet } = usePagePanels();
  const wasOpen = useRef(false);

  useEffect(() => {
    const sidebar = outlet?.closest<HTMLElement>(SIDEBAR);
    if (!sidebar || overlayOpen === wasOpen.current) return;
    wasOpen.current = overlayOpen;

    if (overlayOpen) {
      sidebar.querySelector<HTMLElement>("nav")?.focus();
      return;
    }
    // Focus the user has put somewhere else stays there.
    const active = document.activeElement;
    if (active !== document.body && !sidebar.contains(active)) return;
    document.querySelector<HTMLElement>(TRIGGER)?.focus();
  }, [overlayOpen, outlet]);

  useEffect(() => {
    if (!overlayOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      // A menu the sidebar opened is portaled out of it, and Escape closes that first.
      const target = event.target;
      const sidebar = outlet?.closest<HTMLElement>(SIDEBAR);
      if (
        target instanceof Node &&
        target !== document.body &&
        !sidebar?.contains(target)
      )
        return;
      setOverlayOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [overlayOpen, outlet, setOverlayOpen]);

  return {
    close: () => setOverlayOpen(false),
    /**
     * For the sidebar's own content. A link in a flyout bubbles here too, through React's tree. One in a page's panel
     * doesn't: `SidebarPagePanel` portals it in from the page, so a page that puts links there closes the sidebar itself.
     */
    onLinkClick: (event: MouseEvent<HTMLElement>) => {
      if (!overlayOpen) return;
      if (event.target instanceof Element && event.target.closest("a[href]"))
        setOverlayOpen(false);
    },
  };
};
