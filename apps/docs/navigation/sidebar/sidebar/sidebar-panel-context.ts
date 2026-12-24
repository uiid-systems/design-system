"use client";

import { createContext, useContext } from "react";

export type SidebarPanelsContextValue = {
  /** The id a panel renders with, so its trigger can point `aria-controls` at it. */
  panelId(value: string): string;
  /** Records the trigger focus returns to when its panel closes. Pass `null` to forget it. */
  registerTrigger(value: string, element: HTMLElement | null): void;
  trigger(value: string): HTMLElement | undefined;
};

/** Provided by `SidebarProvider`, so triggers and panels find each other, including a panel the page renders. */
export const SidebarPanelsContext =
  createContext<SidebarPanelsContextValue | null>(null);
SidebarPanelsContext.displayName = "SidebarPanelsContext";

export const useSidebarPanels = () => useContext(SidebarPanelsContext);

/** The open panel's label, for `SidebarPanelClose`'s default name. */
export const SidebarPanelLabelContext = createContext<string | null>(null);
SidebarPanelLabelContext.displayName = "SidebarPanelLabelContext";
