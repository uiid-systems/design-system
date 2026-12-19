import { compiler, RuleType, sanitizer } from "markdown-to-jsx/react";
import type { MarkdownToJSX } from "markdown-to-jsx/react";
import { createElement } from "react";

import type { MarkdownOverrides } from "./markdown.types";
import { MarkdownTable } from "./subcomponents/markdown-table";

import styles from "./markdown.module.css";

type CompileOptions = {
  streaming: boolean;
  overrides?: MarkdownOverrides;
  renderRule?: MarkdownToJSX.Options["renderRule"];
};

/** Control characters and spaces, which browsers strip from a URL before reading its scheme. */
// oxlint-disable-next-line no-control-regex
const URL_IGNORED = /[\u0000- ]/g;

/**
 * markdown-to-jsx's sanitizer, also run on the URL with whitespace removed:
 * the default checks the scheme as written, so `java\tscript:` slips past it
 * while a browser would still read it as `javascript:`.
 */
const strictSanitizer = (value: string): string | null =>
  sanitizer(value.replace(URL_IGNORED, "")) === null ? null : sanitizer(value);

/**
 * A wide table or code block scrolls sideways, and Safari leaves a scroll container out of the tab
 * order, so each takes focus itself, as a named group (not a region, which would make every block
 * a landmark), for keyboard users to reach and scroll it.
 * Tables take Markdown's own styles and scroller: Prose leaves them alone, since it also renders
 * HTML whose tables may be layout. A `codeBlock` override replaces the whole `<pre>`, so this one
 * never reaches it.
 */
const BLOCK_OVERRIDES = {
  pre: {
    props: {
      tabIndex: 0,
      role: "group",
      "aria-label": "Code block",
      className: styles["pre"],
    },
  },
  table: MarkdownTable,
} satisfies MarkdownToJSX.Overrides;

/**
 * `BLOCK_OVERRIDES` plus the `a` and `img` keys only, the element overrides markdown-to-jsx
 * applies, so an object cast past the type cannot replace other elements. `codeBlock` is a rule,
 * not an element: it goes through `withCodeBlock` instead.
 */
const pickOverrides = ({ a, img }: MarkdownOverrides = {}) => ({
  ...BLOCK_OVERRIDES,
  ...(a && { a }),
  ...(img && { img }),
});

type RenderRule = MarkdownToJSX.Options["renderRule"];

/**
 * A last line of only fence characters, after any indent or quote markers and before any trailing
 * spaces or tabs: maybe a closing fence still arriving. The markers stay, so the line still sits
 * in its list item or quote.
 */
const PARTIAL_FENCE = /(?<=(?:^|\n)[ \t>]*)(?:`+|~+)[ \t]*$/;

/**
 * A last line with nothing but quote markers, or with only fence characters after them, below
 * another quoted line. Inside a quoted code block markdown-to-jsx counts it as one more blank line
 * of code. The line above must be quoted, as a `>` alone on a line of unquoted code is code.
 */
const PARTIAL_QUOTE_LINE =
  /(?<=(?:^|\n)(?:[ \t]|[-*+][ \t]|\d+[.)][ \t])*>[^\n]*\n)[ \t]*>[ \t>]*(?:(?:`+|~+)[ \t]*)?$/;

/**
 * The streaming source less a last line that may be a fence still arriving. markdown-to-jsx reads
 * the backticks of a closing fence that has not fully arrived as code, so they would show as a
 * line that vanishes a chunk later, and the block would shrink. Cut from the source, they reach
 * only the block still open at its end, and show once a later chunk makes them code. In a quote
 * the whole line goes, since its marker alone would add a line that the closing fence takes away.
 */
const withoutPartialFence = (source: string) =>
  source.replace(PARTIAL_QUOTE_LINE, "").replace(PARTIAL_FENCE, "");

/**
 * Renders each code block with `CodeBlock`, then hands every node to `renderRule`, whose `next()`
 * for a code block returns that element. The element keeps the block's key and type as the text
 * grows, so an open fence streaming in updates one instance instead of remounting it.
 */
const withCodeBlock =
  (
    CodeBlock: NonNullable<MarkdownOverrides["codeBlock"]>,
    renderRule?: RenderRule,
  ): RenderRule =>
  (next, node, renderChildren, state) => {
    const render =
      node.type === RuleType.codeBlock
        ? () =>
            createElement(CodeBlock, {
              key: state.key,
              code: node.text,
              language: node.lang,
            })
        : next;
    return renderRule
      ? renderRule(render, node, renderChildren, state)
      : render();
  };

/**
 * Compiles markdown to React nodes as a flat list of blocks, so `Prose` sees
 * each block as a direct child. Raw HTML is never parsed: it renders as text.
 * Every URL goes through `strictSanitizer` before `overrides` receive it.
 */
export const compileMarkdown = (
  source: string,
  { streaming, overrides, renderRule }: CompileOptions,
): ReturnType<typeof compiler> => {
  const rule = overrides?.codeBlock
    ? withCodeBlock(overrides.codeBlock, renderRule)
    : renderRule;
  // Only with the override, so markdown without it renders as before.
  const text =
    streaming && overrides?.codeBlock ? withoutPartialFence(source) : source;
  return compiler(text, {
    wrapper: null,
    forceBlock: true,
    disableParsingRawHTML: true,
    optimizeForStreaming: streaming,
    sanitizer: strictSanitizer,
    overrides: pickOverrides(overrides),
    ...(rule && { renderRule: rule }),
  });
};

/** Length of text up to its last complete word, one the whitespace after it has reached. */
export const completeLength = (text: string) => {
  const tail = text.search(/\S+$/);
  return tail === -1 ? text.length : tail;
};

/** The characters that open a markdown block: list bullets, a quote's `>`, a heading's `#`. */
const MARK = String.raw`[-*+>#]`;

/**
 * A token that shows nothing worth a beat of its own, so it goes out with the word after it: a
 * run of block characters (`-`, `>`, `##`, `---`), or an ordered-list number like `1.` or `2)`
 * with only indent and other markers before it on its line. The same number mid-sentence is a
 * word, and so is any other token without a letter or digit, like an emoji, `—` or `}`.
 */
const MARKER = String.raw`(?:${MARK}+|(?<=^[^\S\n]*(?:${MARK}+[^\S\n]+)*)\d{1,9}[.)])`;

/** A marker that is a whole token, at the position the regex starts from. */
const MARKER_TOKEN = new RegExp(String.raw`${MARKER}(?=\s|$)`, "muy");

/** A word, with any markers before it and the whitespace after it. */
const WORD = new RegExp(String.raw`\s*(?:${MARKER}\s+)*\S+\s*`, "muy");

/** The number of words between `from` and `limit`, not counting markers. */
export const countWords = (text: string, from = 0, limit = text.length) => {
  const token = /\S+/gu;
  const marker = new RegExp(MARKER_TOKEN);
  token.lastIndex = from;
  let count = 0;
  for (
    let match = token.exec(text);
    match && token.lastIndex <= limit;
    match = token.exec(text)
  ) {
    marker.lastIndex = match.index;
    if (!marker.test(text)) count++;
  }
  return count;
};

/** The position `count` words on from `from`, never past `limit`. */
export const advanceWords = (
  text: string,
  from: number,
  limit: number,
  count: number,
) => {
  const word = new RegExp(WORD);
  word.lastIndex = from;
  let end = from;
  for (
    let i = 0;
    i < count && word.exec(text) && word.lastIndex <= limit;
    i++
  ) {
    end = word.lastIndex;
  }
  return end;
};
