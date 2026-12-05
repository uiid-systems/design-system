import type { Meta, StoryObj } from "@storybook/react-vite";
import { Group, Stack, Status } from "@uiid/design-system";
import { expect } from "storybook/test";

const meta = {
  title: "Indicators/Status",
  component: Status,
  tags: ["beta"],
  args: {},
  argTypes: {
    pulse: { control: "boolean", table: { category: "Toggles" } },
    color: {
      control: "select",
      options: [
        undefined,
        "red",
        "orange",
        "yellow",
        "green",
        "blue",
        "indigo",
        "purple",
      ],
      table: { category: "Variants" },
    },
  },
  render: (args) => (
    <Stack gap={4}>
      <Status {...args} />
      <Status {...args}>with label</Status>
      <Status {...args} pulse>
        pulsing
      </Status>
      <Status {...args} inverted>
        inverted
      </Status>
    </Stack>
  ),
} satisfies Meta<typeof Status>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "Status" };

const colors = [
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "indigo",
  "purple",
] as const;

export const Colors: Story = {
  render: (args) => (
    <Stack gap={4}>
      <Group gap={2}>
        {colors.map((color) => (
          <Status key={color} {...args} color={color} />
        ))}
      </Group>
      <Group gap={4}>
        {colors.map((color) => (
          <Status key={color} {...args} color={color}>
            {color}
          </Status>
        ))}
      </Group>
    </Stack>
  ),
};

/* A label wider than its container wraps; the dot keeps its size. */
export const LongLabel: Story = {
  render: (args) => (
    <Status {...args} color="green" maxw={120}>
      Connected to the primary region and syncing every change
    </Status>
  ),
  play: async ({ canvasElement }) => {
    const dot = canvasElement.querySelector('[data-slot="status-dot"]')!;
    await expect(dot.getBoundingClientRect().width).toBeCloseTo(8, 0);
  },
};
