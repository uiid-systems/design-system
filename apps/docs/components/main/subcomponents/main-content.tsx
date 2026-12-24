import { Card } from "@uiid/design-system";

import { SHELL_MAIN_ID } from "@/components/shell";
import { PAGE_SPACING } from "@/constants";

import type { MainContentProps } from "../main.types";

/**
 * The page itself: the `<main>` element, as a `Card` with the `shell` variant.
 * It fills the width unless `Main` is given a `maxw`.
 *
 * The title is the page's `<h1>`. One that isn't plain text, such as a name with
 * an icon beside it, is laid out as a row in the same `<h1>`. Pass inline pieces
 * as a fragment, with no heading among them.
 */
export const MainContent = ({
  TitleProps,
  children,
  ...props
}: MainContentProps) => {
  return (
    <Card
      data-slot="main-content"
      variant="shell"
      render={<main />}
      id={SHELL_MAIN_ID}
      // Takes focus from the skip link, and isn't a Tab stop.
      tabIndex={-1}
      minw={0}
      p={PAGE_SPACING}
      TitleProps={{
        render: <h1 />,
        ...TitleProps,
      }}
      {...props}
    >
      {children}
    </Card>
  );
};
MainContent.displayName = "MainContent";
