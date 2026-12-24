"use client";

import { useLayoutEffect } from "react";

import { usePagePanels } from "../provider/PagePanelsContext";
import { useSidebarPanels } from "./sidebar-panel-context";

const TOGGLE = '[data-slot="sidebar-toggle"]';

/**
 * Keeps focus in the sidebar when a page takes its panel away with focus inside it or on its row, instead of dropping
 * it to the body. `Sidebar` calls this, since it outlives the page.
 */
export const usePagePanelFocus = () => {
  const { pagePanels, takeFocusLeft, outlet } = usePagePanels();
  const panels = useSidebarPanels();

  // The panel and its row are both gone by the time the list has changed.
  useLayoutEffect(() => {
    const value = takeFocusLeft();
    // The next page may have taken focus itself.
    if (value === null || document.activeElement !== document.body) return;

    // The next page can bring a panel with the same id, which keeps the row.
    const target =
      panels?.trigger(value) ??
      outlet
        ?.closest('[data-slot="sidebar"]')
        ?.querySelector<HTMLElement>(TOGGLE);
    target?.focus();
  }, [pagePanels, takeFocusLeft, outlet, panels]);
};
