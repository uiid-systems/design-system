"use client";

import { Button } from "@uiid/design-system";

import { SHELL_MAIN_ID } from "../shell.constants";

import styles from "../shell.module.css";

/**
 * In a narrow window the sidebar or details can lie over the page, which is
 * inert underneath and can't take focus. What is on show is the overlay, so the
 * link goes there instead: the sidebar when it is open, since it lies over
 * details too. Depends on the slots `sidebar` and `page-details`.
 */
const focusCover = (event: React.MouseEvent) => {
  const main = document.getElementById(SHELL_MAIN_ID);
  if (!main?.closest("[inert]")) return;
  event.preventDefault();
  const cover =
    document.querySelector<HTMLElement>(
      '[data-slot="sidebar"][data-overlay-open] nav',
    ) ??
    document.querySelector<HTMLElement>(
      '[data-slot="page-details"][data-open]',
    );
  cover?.focus();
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
