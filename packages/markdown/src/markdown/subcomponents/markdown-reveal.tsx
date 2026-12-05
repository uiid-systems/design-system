"use client";

import { Prose } from "@uiid/typography";
import { cx } from "@uiid/utils";
import { RuleType } from "markdown-to-jsx/react";
import type { MarkdownToJSX } from "markdown-to-jsx/react";

import { useStreamPace, useStreamReveal } from "../markdown.hooks";
import type { StreamRevealPass } from "../markdown.hooks";
import type { MarkdownProps } from "../markdown.types";
import { compileMarkdown } from "../markdown.utils";

import streamStyles from "../markdown-streaming.module.css";

type MarkdownRevealProps = Omit<MarkdownProps, "reveal" | "streaming"> & {
  streaming: boolean;
};

const revealRule =
  (words: StreamRevealPass): MarkdownToJSX.Options["renderRule"] =>
  (next, node, _renderChildren, state) => {
    switch (node.type) {
      case RuleType.text:
        return words.text(node.text, state.key);
      case RuleType.codeInline:
        return words.unit(next(), node.text.length, state.key);
      case RuleType.codeBlock:
        words.skip(node.text.length);
        return next();
      default:
        return next();
    }
  };

/** The `reveal` path of `Markdown`, kept apart so plain `Markdown` has no hooks. */
export const MarkdownReveal = ({
  children,
  streaming,
  overrides,
  className,
  style,
  ...props
}: MarkdownRevealProps) => {
  const paced = useStreamPace(children, streaming);
  const words = useStreamReveal({
    streaming: paced.streaming,
    streamId: paced.streamId,
  });

  return (
    <Prose
      data-slot="markdown"
      // Words keep arriving until the last fade ends, so lines wrap greedily until then.
      className={cx(words.active && streamStyles["streaming"], className)}
      style={{ ...words.style, ...style }}
      {...props}
    >
      {compileMarkdown(paced.text, {
        streaming: paced.streaming,
        overrides,
        // The pass would hand the text back as it is; skipping the rule saves the per-node calls.
        renderRule: words.active ? revealRule(words.pass()) : undefined,
      })}
    </Prose>
  );
};
