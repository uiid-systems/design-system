"use client";

import { useEffect, useRef } from "react";

import {
  SHELL_ANNOUNCER_ID,
  SHELL_URGENT_ANNOUNCER_ID,
} from "./shell.constants";

/** How long a message stays in the announcer, in ms. After that a screen reader finds it only in the banner. */
const CLEAR_AFTER = 5000;

/** False until the first page is in place, so the banners that came with it aren't announced over it. */
let ready = false;

export function useAnnouncerReady() {
  useEffect(() => {
    ready = true;
    return () => {
      ready = false;
    };
  }, []);
}

/**
 * Has a screen reader read out the element's text when it appears or changes after the page has loaded. Put the
 * returned ref on the element.
 */
export function useAnnounce<T extends HTMLElement>(urgent: boolean) {
  const ref = useRef<T>(null);
  const announced = useRef("");

  // After every render, since the message is whatever the banner's children come to.
  useEffect(() => {
    const message = ref.current?.textContent?.trim() ?? "";
    if (message === announced.current) return;
    announced.current = message;
    if (!ready) return;

    const announcer = document.getElementById(
      urgent ? SHELL_URGENT_ANNOUNCER_ID : SHELL_ANNOUNCER_ID,
    );
    if (!announcer) return;
    announcer.textContent = message;
    setTimeout(() => {
      if (announcer.textContent === message) announcer.textContent = "";
    }, CLEAR_AFTER);
  });

  return ref;
}
