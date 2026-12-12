"use client";

import { Button } from "@uiid/buttons";
import { ArrowUpIcon } from "@uiid/icons/arrow-up";
import { GlobeIcon } from "@uiid/icons/globe";
import { MicIcon } from "@uiid/icons/mic";
import { PaperclipIcon } from "@uiid/icons/paperclip";
import { SparklesIcon } from "@uiid/icons/sparkles";
import { Group, Stack } from "@uiid/layout";
import { PALETTE_HUES } from "@uiid/tokens";
import { Text } from "@uiid/typography";
import { useEffect, useState } from "react";

import { Form } from "../form/form";
import { Textarea } from "./textarea";
import type { TextareaResize, TextareaVariants } from "./textarea.types";

type Size = NonNullable<TextareaVariants["size"]>;

const SIZES: Size[] = ["xsmall", "small", "medium", "large"];
const RESIZE: TextareaResize[] = ["none", "vertical", "horizontal", "both"];

const DESCRIPTION = "Markdown is supported.";
const ERROR = "Tell us a little more — 20 characters minimum";

export const Default = () => <Textarea placeholder="Placeholder" />;

export const WithLabel = () => (
  <Textarea
    label="Release notes"
    description={DESCRIPTION}
    placeholder="What changed?"
  />
);

export const Sizes = () => (
  <Stack gap={4}>
    {SIZES.map((size) => (
      <Textarea
        key={size}
        size={size}
        label={size}
        placeholder="What changed?"
      />
    ))}
  </Stack>
);

/*
 * A hue tints the whole field surface — background, border, and foreground all
 * resolve from the one prop, so the control reads as a tinted surface rather
 * than a neutral one with an accent.
 */
export const Colors = () => (
  <Stack gap={4}>
    {PALETTE_HUES.map((color) => (
      <Textarea key={color} color={color} label={color} rows={2} />
    ))}
  </Stack>
);

/*
 * `before` and `after` stack above and below the text inside one field surface,
 * so a composer's chips, tools and submit button share the textarea's edge,
 * focus ring and tint. Buttons in a slot stay clickable; plain text and icons
 * let clicks pass through, as in Input's slots.
 */
export const BeforeAfterSlots = () => (
  <Textarea
    aria-label="Message"
    placeholder="Ask anything"
    rows={3}
    resize="none"
    w="full"
    before={
      <Group gap={1}>
        <Button size="xsmall" variant="subtle" shape="pill">
          <PaperclipIcon />
          brief.pdf
        </Button>
        <Button size="xsmall" variant="subtle" shape="pill">
          <SparklesIcon />
          Concise
        </Button>
      </Group>
    }
    after={
      <Group ax="space-between" ay="center" w="full">
        <Group gap={1}>
          <Button
            size="xsmall"
            variant="ghost"
            shape="square"
            tooltip="Attach a file"
          >
            <PaperclipIcon />
          </Button>
          <Button
            size="xsmall"
            variant="ghost"
            shape="square"
            tooltip="Search the web"
          >
            <GlobeIcon />
          </Button>
          <Button
            size="xsmall"
            variant="ghost"
            shape="square"
            tooltip="Dictate"
          >
            <MicIcon />
          </Button>
        </Group>
        <Button size="xsmall" shape="circle" tooltip="Send">
          <ArrowUpIcon />
        </Button>
      </Group>
    }
  />
);

/*
 * While a message sends, the composer marks the textarea `aria-disabled` rather
 * than `disabled`, so focus stays in the field. The slots go inert with it; a
 * Send button pressed from the keyboard hands its focus to the textarea instead
 * of dropping it to the page.
 */
export const PendingSend = () => {
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!pending) return;
    const timer = setTimeout(() => setPending(false), 2000);
    return () => clearTimeout(timer);
  }, [pending]);

  return (
    <Textarea
      aria-label="Message"
      placeholder="Ask anything"
      rows={3}
      resize="none"
      w="full"
      aria-disabled={pending}
      after={
        <Group ax="end" w="full">
          <Button
            size="xsmall"
            shape="circle"
            tooltip="Send"
            loading={pending}
            onClick={() => setPending(true)}
          >
            <ArrowUpIcon />
          </Button>
        </Group>
      }
    />
  );
};

/* `rows` sets the starting height; `size` sets the type scale and padding. */
export const Rows = () => (
  <Group gap={4} ay="start">
    <Textarea rows={2} label="2 rows" />
    <Textarea rows={4} label="4 rows" />
    <Textarea rows={8} label="8 rows" />
  </Group>
);

export const Resize = () => (
  <Stack gap={4}>
    {RESIZE.map((resize) => (
      <Textarea key={resize} resize={resize} label={resize} rows={2} />
    ))}
  </Stack>
);

export const Ghost = () => (
  <Textarea variant="ghost" placeholder="Ghost" rows={3} />
);

export const Fullwidth = () => (
  <Stack gap={4} w="full">
    <Textarea w="full" placeholder="Fullwidth" rows={2} />
    <Textarea placeholder="Not full width" rows={2} />
  </Stack>
);

export const Required = () => (
  <Textarea label="Release notes" required placeholder="What changed?" />
);

export const Disabled = () => (
  <Stack gap={4}>
    <Textarea label="Disabled" disabled placeholder="What changed?" />
    <Textarea
      label="Read only"
      readOnly
      defaultValue="Shipped the forms docs surface."
    />
  </Stack>
);

export const Invalid = () => (
  <Form errors={{ notes: ERROR }}>
    <Textarea name="notes" label="Release notes" defaultValue="Fixed it" />
  </Form>
);

export const Controlled = () => {
  const [value, setValue] = useState("");

  return (
    <Stack gap={3}>
      <Textarea
        label="Bio"
        rows={3}
        placeholder="Tell us about yourself"
        value={value}
        onValueChange={setValue}
      />
      <Text size={-1} emphasis="muted">
        {value.length} characters
      </Text>
    </Stack>
  );
};

export const Uncontrolled = () => (
  <Textarea
    label="Bio"
    rows={3}
    defaultValue="Design engineer working on the UIID system."
  />
);
