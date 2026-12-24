"use client";

import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";

import { BASE_PATH, type AppResolvedNav } from "@/nav";
import { findActive } from "@/navigation/model";

import { PAGE_PANELS } from "./sidebar.constants";

/** The page, group and panel the current path is on. Runs during server rendering too. */
export function useActiveNav(panels: AppResolvedNav) {
  return findActive(panels, usePathname() ?? "", { basePath: BASE_PATH });
}

/** The panels the page at the current path should bring. Runs during server rendering too. */
export function useExpectedPagePanels() {
  const path = (usePathname() ?? "").slice(BASE_PATH.length) || "/";
  return PAGE_PANELS.find((page) => page.path.test(path))?.panels;
}

type OpenGroupsState = { ids: string[]; activeGroupId: string | undefined };

const withGroup = (ids: string[], id: string | undefined) =>
  id && !ids.includes(id) ? [...ids, id] : ids;

/**
 * The open groups, for a controlled `SidebarProvider`. They start as
 * `initialIds`, which the docs set to every group. A navigation opens the
 * group it lands in and leaves every other group as the user left it. Staying
 * in the same group keeps it closed if the user closed it. Nothing is saved.
 */
export function useOpenGroups(
  activeGroupId: string | undefined,
  initialIds: string[] = [],
) {
  const [state, setState] = useState<OpenGroupsState>(() => ({
    ids: withGroup(initialIds, activeGroupId),
    activeGroupId,
  }));

  let current = state;
  if (activeGroupId !== state.activeGroupId) {
    current = { ids: withGroup(state.ids, activeGroupId), activeGroupId };
    setState(current);
  }

  const onOpenGroupsChange = useCallback(
    (ids: string[]) => setState((previous) => ({ ...previous, ids })),
    [],
  );

  return { openGroups: current.ids, onOpenGroupsChange };
}
