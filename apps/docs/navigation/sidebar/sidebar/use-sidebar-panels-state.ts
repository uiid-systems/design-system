"use client";

import { useId, useMemo, useRef } from "react";

import type { SidebarPanelsContextValue } from "./sidebar-panel-context";

/** The ids and triggers panels and their rows share. */
export const useSidebarPanelsState = (): SidebarPanelsContextValue => {
  const baseId = useId();
  const triggers = useRef(new Map<string, HTMLElement>());

  return useMemo(
    () => ({
      // `aria-controls` takes a space-separated list, so an id can't hold whitespace.
      panelId: (value) => `${baseId}panel-${value.replace(/\s+/g, "-")}`,
      registerTrigger: (value, element) => {
        if (element) triggers.current.set(value, element);
        else triggers.current.delete(value);
      },
      trigger: (value) => triggers.current.get(value),
    }),
    [baseId],
  );
};
