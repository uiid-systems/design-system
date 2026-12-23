import type {
  CardColor,
  CardContainerProps,
  CardDescriptionProps,
  CardTitleProps,
} from "./card.types";

export const CARD_DEFAULT_COLOR: CardColor = "neutral";

/** Spaces the header from the body and the body's children from each other. */
export const SHELL_GAP: CardContainerProps["gap"] = 6;

/** Half the shell's gap, so the title and description read as one group above the body. */
export const SHELL_LOCKUP_GAP: CardContainerProps["gap"] = 3;

/** The shell's padding on every side. Card resolves it after the caller's own padding props. */
export const SHELL_PADDING: CardContainerProps["p"] = 6;

export const SHELL_CONTAINER_PROPS = {
  w: "full",
  gap: SHELL_GAP,
} satisfies CardContainerProps;

export const SHELL_TITLE_PROPS = {
  size: 4,
  weight: "medium",
} satisfies CardTitleProps;

/** A page header's description stays at body size. */
export const SHELL_DESCRIPTION_PROPS = {
  size: 0,
} satisfies CardDescriptionProps;
