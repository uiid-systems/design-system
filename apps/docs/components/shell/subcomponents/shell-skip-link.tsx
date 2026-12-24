"use client";

import { Button } from "@uiid/design-system";

import { SHELL_MAIN_ID } from "../shell.constants";

import styles from "../shell.module.css";

/**
 * Details covers the page in a narrow window, and the page can't take focus
 * underneath. What is on show is details, so the link goes there instead.
 * Depends on the slot `page-details`.
 */
const focusCover = (event: React.MouseEvent) => {
  const main = document.getElementById(SHELL_MAIN_ID);
  if (!main || getComputedStyle(main).visibility !== "hidden") return;
  event.preventDefault();
  document
    .querySelector<HTMLElement>('[data-slot="page-details"][data-open]')
    ?.focus();
};

/**
 * The first Tab stop on every page, hidden until it has focus. It takes the
 * keyboard past the sidebar and the header, to the page. `MainContent` has the
 * id it points at.
 */
export const ShellSkipLink = () => {
  return (
    <Button
      size="small"
      render={<a href={`#${SHELL_MAIN_ID}`} />}
      className={styles["shell-skip-link"]}
      onClick={focusCover}
    >
      Skip to content
    </Button>
  );
};
ShellSkipLink.displayName = "ShellSkipLink";
