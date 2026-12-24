import { Children, Fragment, isValidElement } from "react";

import { Example } from "./example";
import { H2, H3 } from "./headings";
import type { TocSection } from "./on-this-page";
import { slugify } from "./slugify";

/** The elements this reads. One alone at the top is a page with a single element, not the compiled page. */
const OWN = new Set<unknown>([H2, H3, Example]);

/** Opens fragments, which `Children.toArray` leaves whole. */
const flatten = (node: React.ReactNode): React.ReactNode[] =>
  Children.toArray(node).flatMap((child) =>
    isValidElement<React.PropsWithChildren>(child) && child.type === Fragment
      ? flatten(child.props.children)
      : [child],
  );

/**
 * The page's own elements, in order. MDX hands the wrapper one element: the
 * compiled page, as a component it has not called yet, so the headings are not
 * in `children` to read. That component is a plain function with no hooks,
 * which only builds elements, so it is called here to get them. Only that one
 * top-level element is called, never a component inside the page.
 */
function pageElements(children: React.ReactNode): React.ReactNode[] {
  const [only, ...rest] = Children.toArray(children);
  if (
    rest.length === 0 &&
    isValidElement<object>(only) &&
    typeof only.type === "function" &&
    !OWN.has(only.type)
  ) {
    const page = only.type as (props: object) => React.ReactNode;
    return flatten(page(only.props));
  }
  return flatten(children);
}

/**
 * The page's table of contents, read from the MDX page's own elements on the
 * server: each `##` heading is a section, and the `###` headings and titled
 * examples after it are its parts. It reads the same ids those elements
 * render, so the links always land. Headings inside a rendered README are not
 * top-level elements of the page, and have no ids, so they are not listed.
 */
export function toSections(children: React.ReactNode): TocSection[] {
  const sections: TocSection[] = [];

  for (const child of pageElements(children)) {
    if (!isValidElement<{ children?: React.ReactNode; title?: string }>(child))
      continue;

    const label =
      child.type === Example ? child.props.title : child.props.children;
    const isPart = child.type === H3 || child.type === Example;
    if ((child.type !== H2 && !isPart) || typeof label !== "string") continue;

    const entry = { id: slugify(label), label };
    const section = sections.at(-1);
    if (isPart && section) section.children.push(entry);
    else sections.push({ ...entry, children: [] });
  }

  return sections;
}
