import css from "../checkbox/checkbox.module.css?raw";

const bordered = css.match(/\.toggle-bordered\s*\{([\s\S]*?)\n\}/)?.[1] ?? "";

const capture = (pattern: RegExp, name: string) => {
  const selector = bordered.match(pattern)?.[1];
  if (!selector) throw new Error(`No ${name} rule in .toggle-bordered`);
  // The formatter wraps a long selector over several lines.
  return selector.replace(/\s+/g, " ").trim();
};

/**
 * The selectors of the bordered Checkbox, Radio and Switch row's state rules,
 * captured off `checkbox.module.css`. Test-only: the test DOM loads no CSS,
 * and happy-dom rejects relative arms in `matches()`, so tests run each
 * relative `:has()` argument as a `:scope` query against the rendered row with
 * `rowHas`.
 */
export const borderedRow = {
  /** The `.toggle-bordered` block's source. */
  source: bordered,
  /** The `:has()` argument of the checked fill. */
  checked: capture(
    /&:has\(([^{]*?)\) \{\s*background-color: var\(--forms-bg\);/,
    "checked",
  ),
  /** The `:has()` argument of the focus ring. */
  focus: capture(/&:has\(([^{]*?)\) \{\s*outline:/, "focus"),
  /** The `:has()` argument that gates the hover fill off. */
  readOnly: capture(/&:not\(:has\(([^{]*?)\)\):hover \{/, "read-only"),
  /** The descendant selector lifted above the label's click overlay. */
  textControl: capture(
    /&\s+([^{&]*?)\s*\{\s*position: relative;\s*z-index: 1;/,
    "text control",
  ),
};

/** Whether `row` matches a relative selector captured in `borderedRow`. */
export const rowHas = (row: Element | null, relative: string) =>
  row?.querySelector(`:scope ${relative}`) != null;
