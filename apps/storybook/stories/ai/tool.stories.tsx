import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tool } from "@uiid/ai";
import { expect } from "storybook/test";

import * as Examples from "../../../../packages/ai/src/tool/tool.examples";

const meta = {
  title: "AI/Tool",
  component: Tool,
  args: {
    part: {
      type: "tool-search",
      state: "output-available",
      input: { query: "weather in Lisbon", units: "celsius" },
      output: { temperature: 21, condition: "Clear", wind: "12 km/h NW" },
    },
    defaultOpen: false,
    b: 1,
  },
  argTypes: {
    part: { control: "object", table: { category: "Content" } },
    defaultOpen: { control: "boolean", table: { category: "State" } },
    open: { table: { disable: true } },
    onOpenChange: { table: { disable: true } },
    disabled: { control: "boolean", table: { category: "State" } },
    b: { control: "number", table: { category: "Border" } },
    render: { table: { disable: true } },
    ref: { table: { disable: true } },
    style: { table: { disable: true } },
    className: { table: { disable: true } },
    children: { table: { disable: true } },
  },
} satisfies Meta<typeof Tool>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => <Examples.Basic {...args} />,
};

export const Basic: Story = {
  render: () => <Examples.Basic />,
};

export const States: Story = {
  render: () => <Examples.States />,
  // The status badge sizes and spaces its icon, so Tool adds no icon rule of its own.
  play: async ({ canvasElement }) => {
    const labels = [
      ...canvasElement.querySelectorAll(
        '[data-slot="tool-status"] [data-slot="badge-text"]',
      ),
    ];
    await expect(labels.length).toBeGreaterThan(0);
    for (const label of labels) {
      const svg = label.querySelector("svg")!;
      // The running state's icon spins, and a rotated box measures larger.
      for (const animation of svg.getAnimations()) animation.cancel();
      const icon = svg.getBoundingClientRect();
      const node = [...label.childNodes].find(
        (child) =>
          child.nodeType === Node.TEXT_NODE && child.textContent?.trim(),
      )!;
      const range = document.createRange();
      range.selectNodeContents(node);
      const text = range.getBoundingClientRect();
      await expect(icon.height).toBeCloseTo(14, 0);
      await expect(Math.abs(text.left - icon.right - 4)).toBeLessThanOrEqual(1);
    }
  },
};

export const Lifecycle: Story = {
  render: () => <Examples.Lifecycle />,
};

export const InMessage: Story = {
  render: () => <Examples.InMessage />,
};

export const LongContent: Story = {
  render: () => <Examples.LongContent />,
};
