import { Group, Stack } from "@uiid/layout";
import { PALETTE_HUES } from "@uiid/tokens";

import { Status } from "../status/status";
import { Badge } from "./badge";
import type { BadgeVariants } from "./badge.types";

type Variant = NonNullable<BadgeVariants["variant"]>;
type Size = NonNullable<BadgeVariants["size"]>;

const VARIANTS: Variant[] = ["subtle", "solid", "ghost"];

const SIZES: Size[] = ["small", "medium", "large"];

export const Default = () => <Badge>New</Badge>;

/* Subtle, the default, tints, solid fills, and ghost paints only the text, with or without a hue. */
export const Variants = () => (
  <Stack gap={2}>
    {([undefined, "green"] as const).map((color) => (
      <Group key={color ?? "uncolored"} gap={2} ay="center">
        {VARIANTS.map((variant) => (
          <Badge key={variant} variant={variant} color={color}>
            {variant}
          </Badge>
        ))}
      </Group>
    ))}
  </Stack>
);

/* The size sets the padding; the label stays on the same small, bold step. */
export const Sizes = () => (
  <Group gap={2} ay="center">
    {SIZES.map((size) => (
      <Badge key={size} size={size}>
        {size}
      </Badge>
    ))}
  </Group>
);

/* Every variant draws its surface, border and text from the one hue. */
export const Colors = () => (
  <Stack gap={3}>
    {VARIANTS.map((variant) => (
      <Group key={variant} gap={2} wrap>
        {PALETTE_HUES.map((color) => (
          <Badge key={color} color={color} variant={variant}>
            {color}
          </Badge>
        ))}
      </Group>
    ))}
  </Stack>
);

/* A mono label lines figures up down a column. */
export const Mono = () => (
  <Stack gap={2} ax="end">
    <Badge family="mono" color="green">
      +12.4%
    </Badge>
    <Badge family="mono" color="red">
      -3.1%
    </Badge>
    <Badge family="mono" color="green">
      +0.8%
    </Badge>
  </Stack>
);

/*
 * Mono digits share one width, so counts line up. A bare count says nothing to
 * a screen reader on its own, so name it.
 */
export const Count = () => (
  <Badge
    variant="solid"
    family="mono"
    color="red"
    size="small"
    role="status"
    aria-label="3 unread messages"
  >
    3
  </Badge>
);

/* A dot-only Status leads the label in the same centred row an icon would. */
export const WithStatus = () => (
  <Badge>
    <Status role="img" aria-label="Online" color="green" />
    Online
  </Badge>
);
