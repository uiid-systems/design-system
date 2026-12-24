"use client";

import { Button } from "@uiid/design-system";
import { cx } from "@uiid/design-system/utils";
import { PanelRightCloseIcon, PanelRightOpenIcon } from "@uiid/icons";

import { PAGE_DETAILS_ID } from "../page-details.constants";
import { usePageDetails } from "../page-details.hooks";
import type { PageDetailsToggleProps } from "../page-details.types";

import styles from "../page-details.module.css";

/**
 * Opens and closes the page's details, from the header. The layout always
 * renders it; CSS hides it on a page without details, so it is right in the
 * server's markup too. Focus stays on it both ways.
 */
export const PageDetailsToggle = ({
  className,
  onClick,
  ...props
}: PageDetailsToggleProps) => {
  const { open, toggle } = usePageDetails();

  return (
    <Button
      data-slot="page-details-toggle"
      shape="square"
      size="small"
      variant="ghost"
      tooltip="Details"
      aria-expanded={open}
      aria-controls={PAGE_DETAILS_ID}
      className={cx(styles["page-details-toggle"], className)}
      onClick={(event) => {
        onClick?.(event);
        toggle();
      }}
      {...props}
    >
      {open ? <PanelRightCloseIcon /> : <PanelRightOpenIcon />}
    </Button>
  );
};
PageDetailsToggle.displayName = "PageDetailsToggle";
