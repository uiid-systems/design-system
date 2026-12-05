"use client";

import { BrainIcon } from "@uiid/icons/brain";
import { CollapsiblePanel, CollapsibleRoot } from "@uiid/interactive";
import { Group } from "@uiid/layout";
import { Markdown } from "@uiid/markdown";
import { Shimmer, Text } from "@uiid/typography";
import { isRenderable } from "@uiid/utils";
import { useEffect, useLayoutEffect, useState } from "react";

import { CollapsibleTrigger } from "../shared/collapsible-trigger/collapsible-trigger";
import { REASONING_AUTO_CLOSE_DELAY } from "./reasoning.constants";
import type { ReasoningLabelState, ReasoningProps } from "./reasoning.types";

import styles from "./reasoning.module.css";

const defaultLabel = ({ streaming, duration }: ReasoningLabelState) => {
  if (streaming) return "Thinking…";
  if (!duration) return "Reasoning";
  return `Thought for ${duration} ${duration === 1 ? "second" : "seconds"}`;
};

export const Reasoning = ({
  children,
  streaming = false,
  duration,
  open: openProp,
  defaultOpen,
  onOpenChange,
  label: labelProp,
  overrides,
  gap = 2,
  ax = "start",
  ...props
}: ReasoningProps) => {
  const controlled = openProp !== undefined;
  const [localOpen, setLocalOpen] = useState(defaultOpen ?? streaming);
  const open = controlled ? openProp : localOpen;
  const [measured, setMeasured] = useState<number>();

  // An uncontrolled block opens when a stream starts, unless the caller asked
  // for it closed. A controlled `open` is the caller's alone.
  const autoOpen = !controlled && defaultOpen !== false;
  useEffect(() => {
    if (streaming && autoOpen) setLocalOpen(true);
  }, [streaming, autoOpen]);

  // Time the stream: the cleanup runs when `streaming` turns off. A layout
  // effect, so the measured label lands before paint instead of a frame of
  // "Reasoning" between "Thinking…" and "Thought for N seconds".
  useLayoutEffect(() => {
    if (!streaming) return;
    const start = Date.now();
    return () => setMeasured(Math.ceil((Date.now() - start) / 1000));
  }, [streaming]);

  // Once a stream has ended, close a beat later, so the finished text is seen
  // before it folds away.
  useEffect(() => {
    if (streaming || controlled || measured === undefined) return;
    const id = setTimeout(
      () => setLocalOpen(false),
      REASONING_AUTO_CLOSE_DELAY,
    );
    return () => clearTimeout(id);
  }, [streaming, controlled, measured]);

  // `null`, like no label at all, keeps the default name.
  const labelSource = labelProp ?? defaultLabel;
  const label =
    typeof labelSource === "function"
      ? labelSource({ streaming, duration: duration ?? measured })
      : labelSource;

  const content = (
    <>
      <BrainIcon aria-hidden />
      {/* Shimmer sizes its sweep from a string, so only text shimmers. */}
      {typeof label !== "string" ? (
        label
      ) : streaming ? (
        <Shimmer>{label}</Shimmer>
      ) : (
        <Text>{label}</Text>
      )}
    </>
  );

  return (
    <CollapsibleRoot
      data-slot="reasoning"
      data-streaming={streaming ? "" : undefined}
      open={open}
      // The root is always controlled from here, so Base UI's own skip on
      // `details.cancel()` never reaches `localOpen`; honor it by hand.
      onOpenChange={(next, details) => {
        onOpenChange?.(next, details);
        if (!controlled && !details.isCanceled) setLocalOpen(next);
      }}
      gap={gap}
      ax={ax}
      {...props}
    >
      {/* With no text yet there is nothing to expand, so the label stands
          alone, without a chevron. The root stays mounted, so the timing and
          auto-open carry on once text arrives. */}
      {isRenderable(children) ? (
        <>
          <CollapsibleTrigger
            data-slot="reasoning-trigger"
            className={styles["trigger"]}
          >
            {content}
          </CollapsibleTrigger>
          <CollapsiblePanel
            data-slot="reasoning-panel"
            w="full"
            instant={false}
          >
            <Markdown streaming={streaming} overrides={overrides}>
              {children}
            </Markdown>
          </CollapsiblePanel>
        </>
      ) : (
        <Group
          data-slot="reasoning-label"
          gap={2}
          ay="center"
          className={styles["label"]}
        >
          {content}
        </Group>
      )}
    </CollapsibleRoot>
  );
};
