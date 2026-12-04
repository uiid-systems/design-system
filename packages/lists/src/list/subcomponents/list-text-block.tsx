import { ConditionalRender, Stack } from "@uiid/layout";
import { isRenderable } from "@uiid/utils";

import type { ListItemProps } from "../list.types";
import { ListDescription } from "./list-description";
import { ListLabel } from "./list-label";

type ListTextBlockProps = Pick<ListItemProps, "label" | "description">;

export const ListTextBlock = ({
  label,
  description,
  ...props
}: ListTextBlockProps) => {
  const hasDescription = isRenderable(description);

  return (
    <ConditionalRender
      condition={hasDescription}
      render={<Stack data-slot="list-text-block" mb={2} {...props} />}
    >
      <ListLabel>{label}</ListLabel>
      {hasDescription && <ListDescription>{description}</ListDescription>}
    </ConditionalRender>
  );
};
ListTextBlock.displayName = "ListTextBlock";
