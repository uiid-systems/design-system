"use client";

import { useHotkeys } from "@tanstack/react-hotkeys";
import { Stack } from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { ResizeHandle } from "@/components/resize-handle";

import { PAGE_DETAILS_ID, PAGE_DETAILS_WIDTH } from "../page-details.constants";
import {
  closePageDetailsOverPage,
  useKeepFocusVisible,
  usePageDetails,
  usePageDetailsOverPage,
} from "../page-details.hooks";
import type { PageDetailsRootProps } from "../page-details.types";

import styles from "../page-details.module.css";

/**
 * The panel itself, which opens and closes. It clips what it holds while its
 * edge moves, so put a `PageDetailsBody` in it to scroll the content. `inert`
 * keeps Tab out from the moment it starts to close; the CSS hides it only once
 * the edge has gone.
 *
 * Cmd+J or Ctrl+J opens and closes it, as Cmd+B does the sidebar. The shortcut
 * is here and not on the toggle, so it does nothing on a page without details.
 *
 * Where the page has no room beside it, it lies over the page instead, with a
 * scrim behind it: the page is inert, and Escape or a tap on the scrim closes it.
 *
 * It must be a direct sibling of `Main`: the shell's layout rules and the
 * toggle both look for it there.
 */
export const PageDetailsRoot = ({
  className,
  children,
  ...props
}: PageDetailsRootProps) => {
  const { open, chosen, over, toggle } = usePageDetails();
  usePageDetailsOverPage(over, PAGE_DETAILS_ID);

  // The choice outlives a navigation. Where details lies over the page, the new page would arrive behind it.
  const pathname = usePathname();
  useEffect(() => {
    closePageDetailsOverPage();
  }, [pathname]);

  const focusToggle = () =>
    document
      .querySelector<HTMLElement>(`[aria-controls="${PAGE_DETAILS_ID}"]`)
      ?.focus();

  // The shortcut, the sidebar and the window can each hide what has focus: the panel as it closes, or the page when
  // details takes its place.
  useKeepFocusVisible(open, focusToggle);

  // The sidebar's options: not while typing, nor when something else took the key.
  useHotkeys(
    [
      { hotkey: "Meta+J", callback: toggle },
      { hotkey: "Control+J", callback: toggle },
    ],
    {
      ignoreInputs: true,
      ignoreDefaultPrevented: true,
      stopPropagation: false,
    },
  );

  return (
    <>
      {/* Behind the panel while it lies over a narrow page. Not a control: Escape and the toggle close it from the keyboard. */}
      <div
        data-slot="page-details-scrim"
        data-open={over ? "" : undefined}
        aria-hidden
        className={styles["page-details-scrim"]}
        // One way, so a second tap while it fades doesn't open the panel again.
        onClick={closePageDetailsOverPage}
      />
      <Stack
        data-slot="page-details"
        data-open={open ? "" : undefined}
        data-chosen={chosen ? "" : undefined}
        inert={!open}
        render={<aside />}
        id={PAGE_DETAILS_ID}
        // Takes focus from the skip link where the panel lies over the page. It isn't a Tab stop.
        tabIndex={-1}
        aria-label="Details"
        className={cx(styles["page-details"], className)}
        {...props}
      >
        {children}
        {/* Last, so Tab goes from the toggle to the content first. */}
        {open && (
          <ResizeHandle
            edge="start"
            width={PAGE_DETAILS_WIDTH}
            label="Resize details"
          />
        )}
      </Stack>
    </>
  );
};
PageDetailsRoot.displayName = "PageDetailsRoot";
