import type { Meta, StoryObj } from "@storybook/react-vite";
import { Conversation } from "@uiid/ai";
import { expect } from "storybook/test";

import * as Examples from "../../../../packages/ai/src/conversation/conversation.examples";

const meta = {
  title: "AI/Conversation",
  component: Conversation,
  args: {
    h: 360,
  },
  argTypes: {
    h: { control: "number", table: { category: "Sizing" } },
    render: { table: { disable: true } },
    ref: { table: { disable: true } },
    style: { table: { disable: true } },
    className: { table: { disable: true } },
    children: { table: { disable: true } },
  },
} satisfies Meta<typeof Conversation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => <Examples.Basic {...args} />,
};

export const Basic: Story = {
  render: () => <Examples.Basic />,
};

/* `maxw` with `mx="auto"` centres the message column: the gaps either side of it inside the viewport match. */
export const CappedColumn: Story = {
  render: () => <Examples.CappedColumn />,
  play: async ({ canvasElement }) => {
    const viewport = canvasElement.querySelector<HTMLElement>(
      '[data-slot="conversation-viewport"]',
    )!;
    const content = canvasElement.querySelector<HTMLElement>(
      '[data-slot="conversation-content"]',
    )!;
    const outer = viewport.getBoundingClientRect();
    const inner = content.getBoundingClientRect();
    // The cap applies, so there is room either side to centre in.
    await expect(inner.width).toBeLessThan(outer.width);
    const left = inner.left - outer.left;
    const right = outer.right - inner.right;
    await expect(left).toBeGreaterThan(0);
    await expect(Math.abs(left - right)).toBeLessThanOrEqual(1);
  },
};

export const Streaming: Story = {
  render: () => <Examples.Streaming />,
};

/* With no cap the column fills the viewport, and the empty state sits in its middle. */
export const EmptyState: Story = {
  render: () => <Examples.EmptyState />,
  play: async ({ canvasElement }) => {
    const viewport = canvasElement.querySelector<HTMLElement>(
      '[data-slot="conversation-viewport"]',
    )!;
    const content = canvasElement.querySelector<HTMLElement>(
      '[data-slot="conversation-content"]',
    )!;
    const empty = canvasElement.querySelector<HTMLElement>(
      '[data-slot="conversation-empty-state"]',
    )!;
    await expect(content.offsetWidth).toBe(viewport.clientWidth);
    await expect(content.offsetHeight).toBe(viewport.clientHeight);
    const outer = content.getBoundingClientRect();
    const inner = empty.getBoundingClientRect();
    const top = inner.top - outer.top;
    const bottom = outer.bottom - inner.bottom;
    await expect(Math.abs(top - bottom)).toBeLessThanOrEqual(1);
  },
};
