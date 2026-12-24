"use client";

import {
  SHELL_ANNOUNCER_ID,
  SHELL_URGENT_ANNOUNCER_ID,
} from "../shell.constants";
import { useAnnouncerReady } from "../shell.hooks";

import styles from "../shell.module.css";

/**
 * Where banners put their text to be read out. A screen reader only announces
 * a change inside an element it already knows, so these are on every page,
 * empty. `ShellFrame` renders them last: their effect has to run after the
 * first page's banners.
 */
export const ShellAnnouncer = () => {
  useAnnouncerReady();

  return (
    <>
      <div
        data-slot="shell-announcer"
        id={SHELL_ANNOUNCER_ID}
        role="status"
        className={styles["shell-announcer"]}
      />
      <div
        data-slot="shell-announcer"
        id={SHELL_URGENT_ANNOUNCER_ID}
        role="alert"
        className={styles["shell-announcer"]}
      />
    </>
  );
};
ShellAnnouncer.displayName = "ShellAnnouncer";
