import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack, Switch } from "@uiid/design-system";
import { expect, waitFor } from "storybook/test";

import * as Examples from "../../../../packages/forms/src/switch/switch.examples";

const meta = {
  title: "Forms/Switch",
  component: Switch,
  parameters: {
    actions: { argTypesRegex: "^on.*" },
  },
  args: {
    label: "Enable notifications",
  },
  argTypes: {
    label: { control: "text", table: { category: "Text" } },
    description: { control: "text", table: { category: "Text" } },

    size: {
      control: "select",
      options: ["xsmall", "small", "medium", "large"],
      table: { category: "Variants" },
    },
    color: {
      control: "select",
      options: [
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

    bordered: { control: "boolean", table: { category: "Toggles" } },
    reversed: { control: "boolean", table: { category: "Toggles" } },
    defaultChecked: { control: "boolean", table: { category: "Toggles" } },
    required: { control: "boolean", table: { category: "Toggles" } },
    disabled: { control: "boolean", table: { category: "Toggles" } },
    readOnly: { control: "boolean", table: { category: "Toggles" } },

    onCheckedChange: { table: { category: "Events" } },

    RootProps: { control: "object", table: { category: "Subcomponents" } },
    ThumbProps: { control: "object", table: { category: "Subcomponents" } },
    FieldProps: { control: "object", table: { category: "Subcomponents" } },
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { render: (args) => <Switch {...args} /> };

export const WithDescription: Story = {
  render: () => <Examples.WithDescription />,
};
export const Sizes: Story = { render: () => <Examples.Sizes /> };
export const Colors: Story = { render: () => <Examples.Colors /> };
export const Bordered: Story = { render: () => <Examples.Bordered /> };
export const Disabled: Story = { render: () => <Examples.Disabled /> };
export const Invalid: Story = {
  render: () => <Examples.Invalid />,
  // A form error marks the root data-invalid, which reddens the edge.
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector<HTMLElement>("[role='switch']")!;
    await expect(root).toHaveAttribute("data-invalid");
    const style = getComputedStyle(root);
    await expect(style.boxShadow).toContain(style.outlineColor);
  },
};
export const Controlled: Story = { render: () => <Examples.Controlled /> };
export const Uncontrolled: Story = { render: () => <Examples.Uncontrolled /> };
export const RightToLeft: Story = {
  render: () => <Examples.RightToLeft />,
  play: async ({ canvasElement }) => {
    const [off, on] = Array.from(
      canvasElement.querySelectorAll<HTMLElement>("[role='switch']"),
    );
    const thumbOf = (root: HTMLElement) =>
      root.querySelector<HTMLElement>("[data-slot='switch-thumb']")!;
    const gaps = (root: HTMLElement) => {
      const track = root.getBoundingClientRect();
      const thumb = thumbOf(root).getBoundingClientRect();
      return {
        start: track.right - thumb.right,
        end: thumb.left - track.left,
      };
    };

    // Right to left, the inline start is the right edge. An unchecked thumb
    // rests there, and a checked one travels to the inline end, on the left.
    await waitFor(() => {
      expect(gaps(off).start).toBeLessThan(gaps(off).end);
      expect(gaps(on).end).toBeLessThan(gaps(on).start);
    });
    await expect(Math.round(gaps(on).end)).toBe(Math.round(gaps(off).start));
  },
};

/* A valid and an invalid edge side by side. A valid checked track fills with
   the same --shade-halftone its edge is drawn in, so it names the valid edge
   colour, and the invalid edge reads the red composes-invalid also gives the
   root's outline. */
export const InvalidEdge: Story = {
  render: () => (
    <Stack gap={3}>
      <Switch defaultChecked label="Valid" />
      <Switch aria-invalid="true" label="Invalid" />
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const [valid, invalid] = Array.from(
      canvasElement.querySelectorAll<HTMLElement>("[role='switch']"),
    );
    const validStyle = getComputedStyle(valid);
    const invalidStyle = getComputedStyle(invalid);

    await expect(invalidStyle.boxShadow).toContain(invalidStyle.outlineColor);
    await expect(invalidStyle.boxShadow).not.toContain(
      validStyle.backgroundColor,
    );
    await expect(validStyle.boxShadow).toContain(validStyle.backgroundColor);
    // Same geometry either way: only the colour changes.
    await expect(invalidStyle.boxShadow.replace(/^\S+\([^)]*\)|^\S+/, "")).toBe(
      validStyle.boxShadow.replace(/^\S+\([^)]*\)|^\S+/, ""),
    );
  },
};
