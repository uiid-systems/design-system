import type { CardProps, GroupProps, StackProps } from "@uiid/design-system";

export type MainRootProps = GroupProps;
export type MainAsideProps = StackProps;
/** No `id`: the skip link points at its own. */
export type MainContentProps = Omit<CardProps, "id">;

/** `title` here is the page's heading, so the native attribute is left out. */
export type MainProps = Omit<MainRootProps, "title"> &
  Pick<MainContentProps, "description" | "action" | "maxw"> & {
    /** The page's `<h1>`. With `null`, the page renders its own, visually hidden. */
    title: Exclude<MainContentProps["title"], undefined>;
    /** Caps the page's width. It fills the width otherwise. The scroll track keeps the full width either way. */
    maxw?: MainContentProps["maxw"];
  };
