// Overlays are client components, so their examples cross that boundary too.
"use client";

import { Button } from "@uiid/buttons";
import { Group, Stack } from "@uiid/layout";
import { Text } from "@uiid/typography";
import { useRef, useState } from "react";

import { Popover } from "./popover";

const BODY =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

const SIDES = ["top", "right", "bottom", "left"] as const;

export const Default = () => (
  <Popover
    trigger={<Button>Open popover</Button>}
    title="Popover title"
    description="Anchored to the trigger and repositioned to stay on screen."
  >
    {BODY}
  </Popover>
);

/*
 * The open popover dims the page behind it, more heavily when it is modal
 * and blocks presses on the page.
 * Paint only: `backdrop={false}` changes how it looks, never how it behaves.
 */
export const Backdrop = () => (
  <Group gap={2}>
    <Popover trigger={<Button>Dims the page</Button>} title="Default">
      {BODY}
    </Popover>
    <Popover trigger={<Button>Modal</Button>} title="Modal" modal>
      {BODY}
    </Popover>
    <Popover
      trigger={<Button>Sits quietly</Button>}
      title="No backdrop"
      backdrop={false}
    >
      {BODY}
    </Popover>
  </Group>
);

/*
 * A step in a tour: the popover is anchored to the control it explains, and
 * `spotlight` keeps that control out of the dim.
 */
export const Spotlight = () => {
  const publish = useRef<HTMLButtonElement>(null);

  return (
    <Group gap={2}>
      <Button variant="subtle">Save draft</Button>
      <Button variant="subtle">Preview</Button>
      <Button ref={publish}>Publish</Button>
      <Popover
        trigger={<Button variant="subtle">Start tour</Button>}
        title="Publish"
        description="Step 3 of 3"
        spotlight={publish}
        PositionerProps={{ anchor: publish }}
      >
        Publishing makes the page public. You can unpublish it at any time.
      </Popover>
    </Group>
  );
};

/** Positioning is forwarded to the Base UI positioner via `PositionerProps`. */
export const Positioning = () => (
  <Group gap={2}>
    {SIDES.map((side) => (
      <Popover
        key={side}
        trigger={<Button>{side}</Button>}
        PositionerProps={{ side }}
        title={`Side: ${side}`}
      >
        Flips to the opposite side when there isn&apos;t room.
      </Popover>
    ))}
  </Group>
);

export const HeaderVariants = () => (
  <Group gap={2}>
    <Popover trigger={<Button>Title only</Button>} title="Title only">
      {BODY}
    </Popover>
    <Popover
      trigger={<Button>Full header</Button>}
      title="Full header"
      description="Title, description, and action."
      action={<Button size="xsmall">Action</Button>}
    >
      {BODY}
    </Popover>
  </Group>
);

/*
 * Apply closes the popover by controlling it; Reset leaves it open, the way a
 * filter panel usually behaves.
 */
export const Footer = () => {
  const [open, setOpen] = useState(false);

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      trigger={<Button>Filters</Button>}
      title="Filters"
      description="Narrow the results."
      footer={
        <Group gap={2} ax="end" w="full">
          <Button size="small" variant="subtle">
            Reset
          </Button>
          <Button size="small" onClick={() => setOpen(false)}>
            Apply
          </Button>
        </Group>
      }
    >
      {BODY}
    </Popover>
  );
};

/**
 * Content taller than the space beside the trigger scrolls in the body, with
 * the header and footer in view. Tab through the buttons at the body's edges
 * to check their focus rings aren't cut off.
 */
export const LongContent = () => (
  <Popover
    trigger={<Button>Filters</Button>}
    title="Filters"
    description="Narrow the results."
    footer={
      <Group gap={2} ax="end" w="full">
        <Button size="small">Apply</Button>
      </Group>
    }
  >
    <Stack gap={3}>
      <Group>
        <Button size="small" variant="subtle">
          Select all
        </Button>
      </Group>
      {Array.from({ length: 24 }, (_, index) => (
        <Text key={index}>Filter option {index + 1}</Text>
      ))}
      <Group>
        <Button size="small" variant="subtle">
          Clear all
        </Button>
      </Group>
    </Stack>
  </Popover>
);
