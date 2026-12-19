import type { GroupProps } from "@uiid/layout";
import type { TextProps } from "@uiid/typography";
import type { VariantProps } from "@uiid/utils";

import type { badgeVariants } from "./badge.variants";

export type BadgeVariants = VariantProps<typeof badgeVariants>;

export type BadgeProps = BadgeVariants &
  GroupProps & {
    /** Typeface family of the label, as on Text. `mono` lines digits up. */
    family?: TextProps["family"];
  };
