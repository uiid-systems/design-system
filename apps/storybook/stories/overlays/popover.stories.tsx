import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, Popover } from "@uiid/design-system";
import { expect, waitFor } from "storybook/test";

import * as Examples from "../../../../packages/overlays/src/popover/popover.examples";

const meta = {
  title: "Overlays/Popover",
  component: Popover,
  args: {
    title: "Popover Title",
    description: "Popover Description",
    action: <Button size="xsmall">Action</Button>,
    footer: "Popover Footer",
    children:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam ipsa hic, accusamus dolor cum minima pariatur provident vero blanditiis vel! Assumenda ipsum officia autem!",
  },
  argTypes: {},
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <Popover {...args} trigger={<Button>Open popover</Button>} />
  ),
};

export const Backdrop: Story = { render: () => <Examples.Backdrop /> };

export const Spotlight: Story = { render: () => <Examples.Spotlight /> };

export const Positioning: Story = { render: () => <Examples.Positioning /> };

export const HeaderVariants: Story = {
  render: () => <Examples.HeaderVariants />,
};

export const Footer: Story = { render: () => <Examples.Footer /> };

export const LongContent: Story = { render: () => <Examples.LongContent /> };

const LONG_LINE =
  "A long line of body text that would run well past a phone's edge if the popup only kept to its own 40rem cap, so it wraps inside the screen instead.";

/* On a 320px screen the popup is no wider than the space the positioner leaves beside the trigger, so a long line wraps inside the screen rather than running off it. */
export const NarrowViewport: Story = {
  globals: { viewport: { value: "mobile1" } },
  render: () => (
    <Popover
      trigger={<Button>Open popover</Button>}
      title="Popover title"
      defaultOpen
    >
      {LONG_LINE}
    </Popover>
  ),
  play: async () => {
    await expect(window.innerWidth).toBe(320);
    const popup = await waitFor(() => {
      const element = document.querySelector<HTMLElement>(
        '[data-slot="popover-popup"]',
      );
      if (!element) throw new Error("The popup has not opened");
      return element;
    });
    await waitFor(() => {
      const box = popup.getBoundingClientRect();
      // collisionPadding (16) on each side.
      expect(box.left).toBeGreaterThanOrEqual(16);
      expect(box.right).toBeLessThanOrEqual(window.innerWidth - 16 + 0.5);
    });
    const page = document.documentElement;
    await expect(page.scrollWidth).toBeLessThanOrEqual(page.clientWidth);
  },
};
