import type { AppNavId } from "@/nav";
import type { PagePanel } from "@/navigation/sidebar";

/** The rows above the labelled section. */
export const SIDEBAR_TOP_IDS: ReadonlySet<AppNavId> = new Set<AppNavId>([
  "home",
  "changelog",
]);

/**
 * The panels each page brings to the sidebar, by its path. The page itself declares them only in the browser, so the
 * sidebar renders their rows from here on the server. A page left out still gets its rows, a moment after it loads.
 */
export const PAGE_PANELS: { path: RegExp; panels: PagePanel[] }[] = [];
