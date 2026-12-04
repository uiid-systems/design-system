import { Prose } from "@uiid/typography";
import { cx } from "@uiid/utils";
import { memo } from "react";

import type { MarkdownProps } from "./markdown.types";
import { compileMarkdown } from "./markdown.utils";
import { MarkdownReveal } from "./subcomponents/markdown-reveal";

import streamStyles from "./markdown-streaming.module.css";

/**
 * Memoized on its props: during a stream the transcript re-renders on every
 * token, and only the message whose text is changing should recompile.
 *
 * Has no hooks of its own so it renders in a server component. `reveal` hands
 * off to a client component, chosen on `reveal` alone so it stays mounted
 * when streaming ends and the last words can finish animating.
 */
export const Markdown = memo(
  ({
    children,
    streaming = false,
    reveal = false,
    overrides,
    className,
    ...props
  }: MarkdownProps) =>
    reveal ? (
      <MarkdownReveal
        streaming={streaming}
        overrides={overrides}
        className={className}
        {...props}
      >
        {children}
      </MarkdownReveal>
    ) : (
      <Prose
        data-slot="markdown"
        className={cx(streaming && streamStyles["streaming"], className)}
        {...props}
      >
        {compileMarkdown(children, { streaming, overrides })}
      </Prose>
    ),
);
Markdown.displayName = "Markdown";
