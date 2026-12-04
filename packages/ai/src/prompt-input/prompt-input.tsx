"use client";

import { Textarea, type TextareaProps } from "@uiid/forms";
import { Group } from "@uiid/layout";
import { cx, useComposedRefs } from "@uiid/utils";
import { useRef, useState } from "react";

import type { PromptInputProps } from "./prompt-input.types";
import { PromptInputSubmit } from "./subcomponents";

import styles from "./prompt-input.module.css";

/**
 * Safari reports the Enter that commits an IME composition with
 * `isComposing` already false, but still with the legacy composition keyCode.
 */
const isComposing = (event: React.KeyboardEvent) =>
  event.nativeEvent.isComposing || event.keyCode === 229;

export const PromptInput = ({
  status = "ready",
  onSubmit,
  onStop,
  header,
  tools,
  label,
  disabled,
  value,
  defaultValue,
  onValueChange,
  onKeyDown,
  className,
  ref,
  ...props
}: PromptInputProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const composedRef = useComposedRefs(ref, textareaRef);
  const isGenerating = status === "submitted" || status === "streaming";

  /* Uncontrolled text still runs through state, so clearing it after a send
     reaches FieldControl and drops its filled state. Writing the DOM value
     directly would leave `data-filled` stale. */
  const isControlled = value !== undefined;
  const [draft, setDraft] = useState(() => String(defaultValue ?? ""));
  const currentText = isControlled ? value : draft;
  /* Blank text disables Send, so pressing it never silently does nothing.
     Stop shows while generating and must stay pressable with the text empty. */
  const isBlank = String(currentText).trim() === "";

  const handleValueChange: NonNullable<TextareaProps["onValueChange"]> = (
    next,
    details,
  ) => {
    if (!isControlled) setDraft(next);
    onValueChange?.(next, details);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const textarea = textareaRef.current;
    if (!textarea || isGenerating) return;

    const text = textarea.value;
    if (text.trim() === "") return;

    onSubmit({ text }, event);
    /* Uncontrolled text is the composer's to clear. Controlled text is the
       caller's, and they clear it when their send has gone through. */
    if (!isControlled) setDraft("");
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    if (event.key !== "Enter" || event.shiftKey || isComposing(event)) return;

    event.preventDefault();
    event.currentTarget.form?.requestSubmit();
  };

  return (
    <form
      data-slot="prompt-input"
      data-status={status}
      className={cx(styles["prompt-input"], className)}
      onSubmit={handleSubmit}
    >
      <Textarea
        ref={composedRef}
        aria-label={label ? undefined : "Message"}
        placeholder="Ask anything"
        rows={1}
        resize="none"
        w="full"
        label={label}
        disabled={disabled}
        value={currentText}
        onValueChange={handleValueChange}
        className={styles["textarea"]}
        onKeyDown={handleKeyDown}
        before={
          header && (
            <Group data-slot="prompt-input-header" gap={1} wrap w="full">
              {header}
            </Group>
          )
        }
        after={
          <Group
            data-slot="prompt-input-footer"
            ax="space-between"
            ay="center"
            gap={2}
            w="full"
          >
            <Group data-slot="prompt-input-tools" gap={1} wrap>
              {tools}
            </Group>
            <PromptInputSubmit
              status={status}
              onStop={onStop}
              disabled={disabled || (!isGenerating && isBlank)}
            />
          </Group>
        }
        {...props}
      />
    </form>
  );
};
PromptInput.displayName = "PromptInput";
