"use client";

import { Stack } from "@uiid/design-system";
import { useSyncExternalStore } from "react";

import type { PagePanel } from "../../provider/pagePanels";
import { usePagePanels } from "../../provider/PagePanelsContext";
import type { SidebarPageSectionProps } from "../sidebar.types";
import { SidebarPanelTrigger } from "./sidebar-panel-trigger";
import { SidebarSection } from "./sidebar-section";

const never = () => () => {};
const NONE: PagePanel[] = [];

/**
 * The rows that open the page's own panels, in a section of their own. Nothing while the page has none.
 *
 * A page declares its panels in the browser, so the server's HTML would have no rows and they would appear a moment
 * after a full load. `expected` is what the page on screen should bring: the server renders those, and once the page
 * has hydrated its own word replaces them, in the same frame.
 */
export const SidebarPageSection = ({
  expected = NONE,
  ...props
}: SidebarPageSectionProps) => {
  const declared = usePagePanels().pagePanels;
  const hydrating = useSyncExternalStore(
    never,
    () => false,
    () => true,
  );
  const pagePanels = hydrating ? expected : declared;
  if (pagePanels.length === 0) return null;

  return (
    <SidebarSection {...props}>
      {pagePanels.map((panel) => (
        // The trigger is a `<div>`, for the footer, and a section is a list.
        <Stack key={panel.value} render={<li />}>
          <SidebarPanelTrigger {...panel} />
        </Stack>
      ))}
    </SidebarSection>
  );
};
SidebarPageSection.displayName = "SidebarPageSection";
