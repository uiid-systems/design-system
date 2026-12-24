"use client";

import { TooltipProvider } from "@uiid/design-system";
import { useEffectEvent, useLayoutEffect } from "react";
import { createPortal } from "react-dom";

import { savedWidth } from "@/components/resize-handle";

import { usePagePanels } from "../../provider/PagePanelsContext";
import { useSidebarPanels } from "../sidebar-panel-context";
import { hasRoomForPanel, panelWidth } from "../sidebar-panel.utils";
import type { SidebarPagePanelProps } from "../sidebar.types";
import { SidebarPanel } from "./sidebar-panel";

/** Whether a page panel can open and leave the page `minPageWidth`, in rem, beside it. A page asks before opening one itself. Measures the window, so it's for the browser only. */
// oxlint-disable-next-line react/only-export-components -- kept beside the panel it measures, as in the page shell this is copied from
export const pagePanelFits = (
  {
    value,
    defaultWidth,
    minWidth,
    maxWidth,
  }: Pick<
    SidebarPagePanelProps,
    "value" | "defaultWidth" | "minWidth" | "maxWidth"
  >,
  minPageWidth: number,
) => {
  const root = document.documentElement;
  const rem = parseFloat(getComputedStyle(root).fontSize);
  const width = panelWidth(value, defaultWidth, minWidth, maxWidth);
  return hasRoomForPanel(
    root.clientWidth / rem,
    savedWidth(width) ?? width.default,
    minPageWidth,
  );
};

/**
 * A page's own panel. Render it anywhere in the page: the sidebar shows it, and a row that opens it, until the page
 * goes. The page renders the content, so it follows the page's state and reads the page's contexts.
 */
export const SidebarPagePanel = ({
  value,
  label,
  icon,
  defaultOpen = false,
  minPageWidth,
  ...props
}: SidebarPagePanelProps) => {
  const { pagePanels, declare, arrive, remove, noteFocusLeft, outlet } =
    usePagePanels();
  const panels = useSidebarPanels();
  const onArrive = useEffectEvent(() =>
    arrive(
      value,
      defaultOpen &&
        (minPageWidth === undefined ||
          pagePanelFits({ value, ...props }, minPageWidth)),
    ),
  );

  // Before paint, so on moving to the page the row and an open panel are there in its first frame. A full load paints
  // the server's HTML first, which never has the open panel, and has the row only where `SidebarPageSection` expects it. A new label or icon only updates the row: were it one effect with the
  // next, it would close the panel too.
  useLayoutEffect(() => {
    declare({ value, label, icon });
  }, [declare, value, label, icon]);

  useLayoutEffect(() => {
    onArrive();
    return () => {
      // The panel is still in the document here, and `Sidebar` moves focus once it isn't.
      const focused = document.activeElement;
      const panel = panels && document.getElementById(panels.panelId(value));
      if (
        focused &&
        (panel?.contains(focused) || focused === panels?.trigger(value))
      )
        noteFocusLeft(value);
      remove(value);
    };
  }, [remove, value, panels, noteFocusLeft]);

  // The server can't render a portal, so hydration mustn't either. The panel is declared only after that.
  const declared = pagePanels.some((panel) => panel.value === value);
  if (!outlet || !declared) return null;

  return createPortal(
    // The sidebar's own provider isn't around the page.
    <TooltipProvider>
      <SidebarPanel value={value} label={label} {...props} />
    </TooltipProvider>,
    outlet,
  );
};
SidebarPagePanel.displayName = "SidebarPagePanel";
