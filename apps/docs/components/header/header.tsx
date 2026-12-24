import type { HeaderProps } from "./header.types";
import { HeaderRoot } from "./subcomponents";

/** The bar over the page. Its `children` sit apart, at its two ends. */
export const Header = ({ children, ...props }: HeaderProps) => {
  return <HeaderRoot {...props}>{children}</HeaderRoot>;
};
Header.displayName = "Header";
