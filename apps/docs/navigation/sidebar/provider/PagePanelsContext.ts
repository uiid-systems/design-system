"use client";

import { createContext, useContext } from "react";

import type { PagePanel, PagePanelActions } from "./pagePanels";

export type PagePanelsContextValue = PagePanelActions & {
  /** The panels the page on screen has declared. */
  pagePanels: PagePanel[];
  /** Records the panel focus was in, or on the row of, as its page takes it away. */
  noteFocusLeft(value: string): void;
  /** That panel, once: asking forgets it. */
  takeFocusLeft(): string | null;
  /** The place in the sidebar the page's panels render into, once the sidebar is on screen. */
  outlet: HTMLElement | null;
  setOutlet(element: HTMLElement | null): void;
};

/** Provided by `SidebarProvider`, the one place around both the sidebar and the page. */
export const PagePanelsContext = createContext<PagePanelsContextValue | null>(
  null,
);
PagePanelsContext.displayName = "PagePanelsContext";

export const usePagePanels = (): PagePanelsContextValue => {
  const context = useContext(PagePanelsContext);
  if (!context) {
    throw new Error("usePagePanels must be used inside a <SidebarProvider>.");
  }
  return context;
};
