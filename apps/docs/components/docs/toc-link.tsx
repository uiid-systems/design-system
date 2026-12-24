import { Text } from "@uiid/design-system";

type TocLinkProps = { id: string; label: string };

/** A link to a section of the page, in the table of contents. */
export const TocLink = ({ id, label }: TocLinkProps) => (
  <Text
    data-slot="toc-link"
    render={<a href={`#${id}`} />}
    size={0}
    emphasis="muted"
  >
    {label}
  </Text>
);
TocLink.displayName = "TocLink";
