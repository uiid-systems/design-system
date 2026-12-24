/*
 * The layout's shared decisions. Spacing is in spacing units, and most of it is set from the page's, so the parts stay
 * in step when it changes.
 */

/** Around the page's content. */
export const PAGE_SPACING = 6;

/** At the sides of the sticky footer, so its buttons line up with the page's right edge. */
export const FOOTER_SPACING = PAGE_SPACING;

/** Where the sticky footer puts its buttons. A page can pass its own `ax`. */
export const FOOTER_ALIGNMENT = "end";

/** Between the sticky footer's buttons. */
export const FOOTER_GAP = 2;

/** At the sides of the header, and between its two ends. The banners use it at their sides too, so their text lines up with the header's. */
export const HEADER_SPACING = PAGE_SPACING / 2;

/** The header's height in px, bottom border included. */
export const SHELL_BAR_HEIGHT = 52;

/** Above and below the text of the global and page banners. */
export const BANNER_SPACING = 2;

/** Around the details panel's content, and between its parts. */
export const DETAILS_SPACING = 4;

/** The site's name, in the sidebar and the browser tab. */
export const SITE_TITLE = "uiid docs";
export const SITE_DESCRIPTION =
  "Documentation for UIID - A modern, modular component library built with TypeScript, Vite, React, and CSS Modules.";
