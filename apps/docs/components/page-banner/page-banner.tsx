import { ShellBanner } from "@/components/shell";

import type { PageBannerProps } from "./page-banner.types";

/**
 * A strip under the header for something that concerns this page only, such as
 * a failed sync or a draft, or the links to the pages before and after it. A
 * page renders it just before its `Main`, outside the scroll track, so it stays
 * put while the page scrolls.
 */
export const PageBanner = ({ children, ...props }: PageBannerProps) => {
  return (
    <ShellBanner
      data-slot="page-banner"
      aria-label="Page announcement"
      {...props}
    >
      {children}
    </ShellBanner>
  );
};
PageBanner.displayName = "PageBanner";
