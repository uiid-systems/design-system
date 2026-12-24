"use client";

import { useCallback, useMemo, useRef, useState } from "react";

import { pagePanelActions, type PagePanel } from "./pagePanels";
import type { PagePanelsContextValue } from "./PagePanelsContext";

/** The provider's side of page panels: the ones declared, and the actions a page calls. `setPanel` must be stable. */
export const usePagePanelsState = (
  setPanel: Parameters<typeof pagePanelActions>[1],
): PagePanelsContextValue => {
  const [pagePanels, setPagePanels] = useState<PagePanel[]>([]);
  const [outlet, setOutlet] = useState<HTMLElement | null>(null);
  const focusLeft = useRef<string | null>(null);
  const noteFocusLeft = useCallback((value: string) => {
    focusLeft.current = value;
  }, []);
  const takeFocusLeft = useCallback(() => {
    const value = focusLeft.current;
    focusLeft.current = null;
    return value;
  }, []);
  const actions = useMemo(
    () => pagePanelActions(setPagePanels, setPanel),
    [setPanel],
  );

  return useMemo(
    () => ({
      pagePanels,
      ...actions,
      noteFocusLeft,
      takeFocusLeft,
      outlet,
      setOutlet,
    }),
    [pagePanels, actions, noteFocusLeft, takeFocusLeft, outlet],
  );
};
