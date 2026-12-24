import type { ResizableWidth } from "@/components/resize-handle";

/** Ties the header's toggle to the panel. A page has at most one. */
export const PAGE_DETAILS_ID = "page-details";

/** The width the user can change. The default is repeated in `page-details.module.css`. */
export const PAGE_DETAILS_WIDTH: ResizableWidth = {
  variable: "--page-details-saved-width",
  storageKey: "page-details-width",
  default: 20,
  min: 16,
  max: 32,
};
