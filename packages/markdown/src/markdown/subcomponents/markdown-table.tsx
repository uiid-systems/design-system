import { cx } from "@uiid/utils";
import type { ComponentPropsWithoutRef } from "react";

import styles from "../markdown.module.css";

/**
 * A markdown table inside a scroller. The table keeps its table display, so every browser keeps
 * its table semantics, and the wrapper scrolls a wide one sideways. Safari leaves a scroll
 * container out of the tab order, so the wrapper takes focus itself, as a named region, for
 * keyboard users to reach and scroll it.
 */
export const MarkdownTable = ({
  className,
  ...props
}: ComponentPropsWithoutRef<"table">) => (
  <div
    role="region"
    aria-label="Table"
    tabIndex={0}
    className={styles["scroller"]}
  >
    <table className={cx(styles["table"], className)} {...props} />
  </div>
);
