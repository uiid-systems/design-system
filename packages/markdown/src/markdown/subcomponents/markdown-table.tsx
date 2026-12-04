import { cx } from "@uiid/utils";
import type { ComponentPropsWithoutRef } from "react";

import styles from "../markdown.module.css";

/**
 * A markdown table inside a scroller. The table keeps its table display, so every browser keeps
 * its table semantics, and the wrapper scrolls a wide one sideways. Safari leaves a scroll
 * container out of the tab order, so the wrapper takes focus itself, as a named group, for
 * keyboard users to reach and scroll it. A group rather than a region, so a transcript of many
 * tables does not fill the landmark list.
 */
export const MarkdownTable = ({
  className,
  ...props
}: ComponentPropsWithoutRef<"table">) => (
  <div
    role="group"
    aria-label="Table"
    tabIndex={0}
    className={styles["scroller"]}
  >
    <table className={cx(styles["table"], className)} {...props} />
  </div>
);
