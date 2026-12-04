import type { Meta, StoryObj } from "@storybook/react-vite";
import { Group, Badge, Status } from "@uiid/design-system";
import { CircleCheckIcon } from "@uiid/icons/circle-check";
import { expect } from "storybook/test";

/** The box of an element's own text, leaving out its child elements. */
const textRect = (element: Element) => {
  const node = [...element.childNodes].find(
    (child) => child.nodeType === Node.TEXT_NODE && child.textContent?.trim(),
  )!;
  const range = document.createRange();
  range.selectNodeContents(node);
  return range.getBoundingClientRect();
};

const meta = {
  title: "Indicators/Badge",
  component: Badge,
  tags: ["beta"],
  args: {},
  argTypes: {
    size: {
      control: "select",
      options: ["small", "medium", "large"],
      table: { category: "Variants" },
    },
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
        "neutral",
      ],
      table: { category: "Variants" },
    },
  },
  render: (args) => <Badge {...args}>Badge</Badge>,
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "Badge" };

const colors = [
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "indigo",
  "purple",
  "neutral",
] as const;

export const Colors: Story = {
  render: (args) => (
    <Group gap={2}>
      {colors.map((color) => (
        <Badge key={color} {...args} color={color}>
          {color}
        </Badge>
      ))}
    </Group>
  ),
};

/* A bare icon is sized and spaced by the badge. */
export const WithIcon: Story = {
  render: (args) => (
    <Group gap={2} ay="center">
      {(["small", "medium", "large"] as const).map((size) => (
        <Badge key={size} {...args} size={size} color="green">
          <CircleCheckIcon />
          Paid
        </Badge>
      ))}
    </Group>
  ),
  play: async ({ canvasElement }) => {
    const labels = [
      ...canvasElement.querySelectorAll('[data-slot="badge-text"]'),
    ];
    await expect(labels).toHaveLength(3);
    for (const label of labels) {
      const icon = label.querySelector("svg")!.getBoundingClientRect();
      const text = textRect(label);
      // --badge-icon-size (0.875rem), not lucide's 24px default.
      await expect(icon.height).toBeCloseTo(14, 0);
      // --badge-gap (0.25rem) between the icon and the label.
      await expect(Math.abs(text.left - icon.right - 4)).toBeLessThanOrEqual(1);
    }
  },
};

/* A dot-only Status lines up with the label. */
export const WithStatus: Story = {
  render: (args) => (
    <Badge {...args}>
      <Status role="img" aria-label="Online" color="green" />
      Online
    </Badge>
  ),
  play: async ({ canvasElement }) => {
    const label = canvasElement.querySelector('[data-slot="badge-text"]')!;
    const dot = label
      .querySelector('[data-slot="status-dot"]')!
      .getBoundingClientRect();
    const text = textRect(label);
    const centre = (rect: DOMRect) => rect.top + rect.height / 2;
    await expect(Math.abs(centre(dot) - centre(text))).toBeLessThanOrEqual(1);
  },
};
