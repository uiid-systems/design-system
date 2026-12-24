"use client";

import { useHotkeys, type HotkeyChord } from "@tanstack/react-hotkeys";

export type SidebarHotkey = HotkeyChord;

export const DEFAULT_SIDEBAR_HOTKEYS = Object.freeze<SidebarHotkey[]>([
  "Meta+B",
  "Control+B",
  "[",
  "]",
]);

const resolveHotkeys = (shortcuts: boolean | SidebarHotkey[]) => {
  if (shortcuts === true) return [...DEFAULT_SIDEBAR_HOTKEYS];
  if (shortcuts === false) return [];
  return shortcuts;
};

export const useSidebarShortcuts = (
  shortcuts: boolean | SidebarHotkey[],
  toggle: () => void,
) => {
  useHotkeys(
    resolveHotkeys(shortcuts).map((hotkey) => ({ hotkey, callback: toggle })),
    {
      // "auto" would let Cmd/Ctrl+B fire while typing.
      ignoreInputs: true,
      ignoreDefaultPrevented: true,
      stopPropagation: false,
    },
  );
};
