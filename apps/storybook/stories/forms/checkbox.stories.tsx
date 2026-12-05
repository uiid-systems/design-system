import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "@uiid/design-system";
import { expect, within } from "storybook/test";

import * as Examples from "../../../../packages/forms/src/checkbox/checkbox.examples";

const meta = {
  title: "Forms/Checkbox",
  component: Checkbox,
  parameters: {
    actions: { argTypesRegex: "^on.*" },
  },
  args: {
    label: "Email me about product updates",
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
    hideIndicator: { control: "boolean", table: { category: "Toggles" } },
    indeterminate: { control: "boolean", table: { category: "Toggles" } },
    defaultChecked: { control: "boolean", table: { category: "Toggles" } },
    required: { control: "boolean", table: { category: "Toggles" } },
    disabled: { control: "boolean", table: { category: "Toggles" } },
    readOnly: { control: "boolean", table: { category: "Toggles" } },

    onCheckedChange: { table: { category: "Events" } },

    FieldProps: { control: "object", table: { category: "Subcomponents" } },
    IndicatorProps: { control: "object", table: { category: "Subcomponents" } },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { render: (args) => <Checkbox {...args} /> };

export const WithDescription: Story = {
  render: () => <Examples.WithDescription />,
};
export const Sizes: Story = { render: () => <Examples.Sizes /> };
export const Colors: Story = { render: () => <Examples.Colors /> };
export const Bordered: Story = { render: () => <Examples.Bordered /> };
export const HideIndicator: Story = {
  render: () => <Examples.HideIndicator />,
};
export const Indeterminate: Story = {
  render: () => <Examples.Indeterminate />,
};
export const Disabled: Story = { render: () => <Examples.Disabled /> };
export const Required: Story = { render: () => <Examples.Required /> };
export const Invalid: Story = { render: () => <Examples.Invalid /> };
export const Controlled: Story = { render: () => <Examples.Controlled /> };
export const Uncontrolled: Story = { render: () => <Examples.Uncontrolled /> };

/*
 * A bordered row stretches its label's hit area over the whole row, so a link
 * in the description has to sit above that overlay to be clickable. The play
 * function asks the browser what the pointer would hit and clicks that, the
 * way a real click resolves its target.
 */
export const BorderedWithLink: Story = {
  render: () => (
    <Checkbox
      bordered
      label="Accept the terms"
      description={
        <>
          Read the{" "}
          <a href="#terms" onClick={(event) => event.preventDefault()}>
            terms of service
          </a>{" "}
          before you continue.
        </>
      }
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole("checkbox", { name: "Accept the terms" });
    const link = canvas.getByRole("link", { name: "terms of service" });

    const hitAt = (rect: DOMRect, x = rect.width / 2) =>
      document.elementFromPoint(rect.left + x, rect.top + rect.height / 2);

    // The link is the topmost hit, so it takes the click and the row stays.
    const onLink = hitAt(link.getBoundingClientRect());
    await expect(onLink).toBe(link);
    (onLink as HTMLElement).click();
    await expect(checkbox).not.toBeChecked();

    // Elsewhere in the description the overlay is the hit, and toggles.
    const description = link.closest("[data-slot='field-description']")!;
    const onText = hitAt(description.getBoundingClientRect(), 2);
    await expect(onText).not.toBe(link);
    (onText as HTMLElement).click();
    await expect(checkbox).toBeChecked();
  },
};
