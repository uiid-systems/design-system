import type { Meta, StoryObj } from "@storybook/react-vite";
import { List } from "@uiid/design-system";
import { StarIcon } from "@uiid/icons/star";
import { expect } from "storybook/test";

import * as Examples from "../../../../packages/lists/src/list/list.examples";

const meta = {
  title: "Lists/List",
  component: List,
  argTypes: {
    marker: {
      control: "select",
      options: ["none", "disc", "decimal", "square"],
      table: { category: "Variants" },
    },
  },
} satisfies Meta<typeof List>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { render: () => <Examples.Default /> };
/**
 * Each item icon keeps its size and sits centred on its label's first line,
 * the line box of the label's own type, whatever the label wraps to.
 */
const expectIconsCentredOnFirstLine = async (canvasElement: HTMLElement) => {
  const icons = [
    ...canvasElement.querySelectorAll<SVGElement>(
      '[data-slot="list-item-icon"]',
    ),
  ];
  await expect(icons.length).toBeGreaterThan(0);

  for (const icon of icons) {
    const label = icon
      .closest('[data-slot="list-item"]')!
      .querySelector<HTMLElement>('[data-slot="list-text-label"]')!;
    const size = parseFloat(getComputedStyle(icon).width);
    const lineHeight = parseFloat(getComputedStyle(label).lineHeight);
    const iconBox = icon.getBoundingClientRect();
    const labelTop = label.getBoundingClientRect().top;

    await expect(iconBox.width).toBeCloseTo(size, 1);
    await expect(iconBox.height).toBeCloseTo(size, 1);
    await expect(iconBox.top + iconBox.height / 2).toBeCloseTo(
      labelTop + lineHeight / 2,
      0,
    );
  }
};

export const WithIcons: Story = {
  render: () => <Examples.WithIcons />,
  play: ({ canvasElement }) => expectIconsCentredOnFirstLine(canvasElement),
};
export const WithDescriptions: Story = {
  render: () => <Examples.WithDescriptions />,
  play: ({ canvasElement }) => expectIconsCentredOnFirstLine(canvasElement),
};

/** A narrow List whose label wraps: the icon keeps its size and its first line. */
export const WrappingLabel: Story = {
  render: () => (
    <List
      w={40}
      items={[
        {
          label: "A label long enough to wrap onto several lines here",
          icon: StarIcon,
        },
      ]}
    />
  ),
  play: async ({ canvasElement }) => {
    const label = canvasElement.querySelector<HTMLElement>(
      '[data-slot="list-text-label"]',
    )!;
    const lineHeight = parseFloat(getComputedStyle(label).lineHeight);
    await expect(label.getBoundingClientRect().height).toBeGreaterThan(
      lineHeight * 1.5,
    );
    await expectIconsCentredOnFirstLine(canvasElement);
  },
};
export const NestedGroups: Story = { render: () => <Examples.NestedGroups /> };
export const Markers: Story = { render: () => <Examples.Markers /> };
export const Composable: Story = { render: () => <Examples.Composable /> };
