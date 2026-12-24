import type { PageDetailsProps } from "./page-details.types";
import { PageDetailsBody, PageDetailsRoot } from "./subcomponents";

/**
 * The collapsible panel on the right, for more about what the page shows. A
 * page renders it first, before any banner and its `Main`, so Tab goes from
 * the header's toggle straight into it. The shell's grid puts it on the right.
 * Closed, it stays in the DOM but out of reach of Tab and a screen reader.
 *
 * It must be a direct sibling of `Main`: the shell's layout rules and the
 * toggle both look for it there.
 *
 * When the content holds nothing to focus, compose `PageDetailsRoot` and
 * `PageDetailsBody` instead, and make the body focusable.
 */
export const PageDetails = ({ children, ...props }: PageDetailsProps) => {
  return (
    <PageDetailsRoot {...props}>
      <PageDetailsBody>{children}</PageDetailsBody>
    </PageDetailsRoot>
  );
};
PageDetails.displayName = "PageDetails";
