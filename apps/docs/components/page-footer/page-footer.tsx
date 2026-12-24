import { Group } from "@uiid/design-system";

import { SHELL_BORDER_WIDTH } from "@/components/shell";
import { FOOTER_ALIGNMENT, FOOTER_GAP, FOOTER_SPACING } from "@/constants";

import type { PageFooterProps } from "./page-footer.types";

/**
 * The bar under the page for its actions, such as Save and Cancel. A page
 * renders it just after its `Main`, outside the scroll track, so it stays put
 * and covers nothing while the page scrolls. It is a named region rather than
 * a `<footer>`, which here would be announced as the whole app's footer.
 *
 * It must be a direct sibling of `Main`: the shell's layout rules depend on
 * it, so don't wrap the two in a `<form>`. Give the page's form an id and the
 * Save button `type="submit" form="<form id>"` instead.
 */
export const PageFooter = ({ children, ...props }: PageFooterProps) => {
  return (
    <Group
      data-slot="page-footer"
      render={<section />}
      aria-label="Page actions"
      flex="none"
      wrap
      ax={FOOTER_ALIGNMENT}
      ay="center"
      gap={FOOTER_GAP}
      px={FOOTER_SPACING}
      py={4}
      bt={SHELL_BORDER_WIDTH}
      w="full"
      {...props}
    >
      {children}
    </Group>
  );
};
PageFooter.displayName = "PageFooter";
