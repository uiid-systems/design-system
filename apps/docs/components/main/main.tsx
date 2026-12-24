import type { MainProps } from "./main.types";
import { MainContent, MainRoot } from "./subcomponents";

/**
 * The page, scrolling under the header.
 *
 * `title`, `description` and `action` are the page's own header. Every page has
 * exactly one `<h1>`, and it is the page's title: it starts as the page's label
 * from `nav.ts`, and a page can pass another. The breadcrumbs keep the short nav
 * label and are never a heading. A page with no visible title passes `null`, and
 * renders its own visually hidden `<h1>`.
 */
export const Main = ({
  title,
  description,
  action,
  maxw,
  children,
  ...props
}: MainProps) => {
  return (
    <MainRoot {...props}>
      <MainContent
        title={title}
        description={description}
        action={action}
        maxw={maxw}
      >
        {children}
      </MainContent>
    </MainRoot>
  );
};
Main.displayName = "Main";
