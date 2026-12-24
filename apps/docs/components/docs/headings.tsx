import { Text } from "@uiid/design-system";

import { slugify } from "./slugify";

const headingId = (children: React.ReactNode) =>
  typeof children === "string" ? slugify(children) : undefined;

/** An MDX page's `##` heading: a section of the page, with an anchor. */
export const H2 = ({ children }: React.PropsWithChildren) => (
  <Text render={<h2 />} id={headingId(children)} size={4} weight="semibold">
    {children}
  </Text>
);

/** An MDX page's `###` heading: a part of a section, with an anchor. */
export const H3 = ({ children }: React.PropsWithChildren) => (
  <Text render={<h3 />} id={headingId(children)} size={2} weight="semibold">
    {children}
  </Text>
);
