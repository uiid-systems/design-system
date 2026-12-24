import type { GroupProps } from "@uiid/design-system";

import type { ShellBarProps } from "@/components/shell";

export type HeaderRootProps = ShellBarProps;
export type HeaderGroupProps = GroupProps;

/** `children` sit apart, at the header's two ends. */
export type HeaderProps = HeaderRootProps;
