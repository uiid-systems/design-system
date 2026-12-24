import type { ButtonProps, StackProps } from "@uiid/design-system";

/** No `id`: the toggle's `aria-controls` points at the panel's own. */
export type PageDetailsRootProps = Omit<StackProps, "id">;
export type PageDetailsBodyProps = StackProps;
export type PageDetailsToggleProps = Omit<ButtonProps, "children">;

export type PageDetailsProps = PageDetailsRootProps;
