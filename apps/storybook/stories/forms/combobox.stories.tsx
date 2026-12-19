import type { Meta, StoryObj } from "@storybook/react-vite";
import { Combobox } from "@uiid/design-system";
import { expect, screen, userEvent, waitFor, within } from "storybook/test";

import * as Examples from "../../../../packages/forms/src/combobox/combobox.examples";
import { MOCK_COMBOBOX_ITEMS } from "../../../../packages/forms/src/combobox/combobox.mocks";
import { expectPopupWithinViewport, LONG_LIST_ITEMS } from "./popup-bounds";

const meta = {
  title: "Forms/Combobox",
  component: Combobox,
  parameters: {
    actions: { argTypesRegex: "^on.*" },
  },
  args: {
    label: "Fruit",
    placeholder: "Search fruit",
    items: MOCK_COMBOBOX_ITEMS,
  },
  argTypes: {
    label: { control: "text", table: { category: "Text" } },
    description: { control: "text", table: { category: "Text" } },
    placeholder: { control: "text", table: { category: "Text" } },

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

    items: { control: "object", table: { category: "Data" } },
    value: { control: "text", table: { category: "Data" } },
    defaultValue: { control: "text", table: { category: "Data" } },

    multiple: { control: "boolean", table: { category: "Toggles" } },
    required: { control: "boolean", table: { category: "Toggles" } },
    disabled: { control: "boolean", table: { category: "Toggles" } },
    readOnly: { control: "boolean", table: { category: "Toggles" } },

    onValueChange: { table: { category: "Events" } },
    onOpenChange: { table: { category: "Events" } },
    onFocus: { table: { category: "Events" } },
    onBlur: { table: { category: "Events" } },

    RootProps: { control: "object", table: { category: "Subcomponents" } },
    InputProps: { control: "object", table: { category: "Subcomponents" } },
    InputGroupProps: {
      control: "object",
      table: { category: "Subcomponents" },
    },
    PortalProps: { control: "object", table: { category: "Subcomponents" } },
    PositionerProps: {
      control: "object",
      table: { category: "Subcomponents" },
    },
    PopupProps: { control: "object", table: { category: "Subcomponents" } },
    ListProps: { control: "object", table: { category: "Subcomponents" } },
  },
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { render: (args) => <Combobox {...args} /> };

export const WithLabel: Story = { render: () => <Examples.WithLabel /> };
export const Sizes: Story = { render: () => <Examples.Sizes /> };
export const Colors: Story = { render: () => <Examples.Colors /> };
export const BeforeAfterSlots: Story = {
  render: () => <Examples.BeforeAfterSlots />,
};
export const Disabled: Story = { render: () => <Examples.Disabled /> };
export const Required: Story = { render: () => <Examples.Required /> };
export const Invalid: Story = { render: () => <Examples.Invalid /> };
export const Controlled: Story = { render: () => <Examples.Controlled /> };
export const Uncontrolled: Story = { render: () => <Examples.Uncontrolled /> };
export const Multiple: Story = { render: () => <Examples.Multiple /> };
export const Grouped: Story = { render: () => <Examples.Grouped /> };

/** The portalled part with `slot`, which is mounted whenever the popup is open. */
const getPart = (slot: string) => {
  const part = document.querySelector<HTMLElement>(`[data-slot="${slot}"]`);
  expect(part).not.toBeNull();
  return part!;
};

/* Opening starts the load. The loading row is the only thing in the popup until the items arrive, then neither live region takes up any height: the empty one drops its padding along with its message. */
export const LazyItems: Story = {
  render: () => <Examples.LazyItems />,
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("combobox"));

    await waitFor(() => {
      expect(getPart("combobox-status")).toHaveTextContent("Loading…");
      expect(getPart("combobox-status-spinner")).toBeVisible();
      expect(getPart("combobox-empty").offsetHeight).toBe(0);
    });

    await screen.findByRole("option", { name: "Canada" }, { timeout: 5000 });
    expect(getPart("combobox-status").offsetHeight).toBe(0);
    expect(getPart("combobox-empty").offsetHeight).toBe(0);
  },
};

/* A hundred options in a 320px viewport: the popup stays inside the viewport, its list scrolls, and a long option wraps. The input fills the viewport edge to edge, wider than the room Base UI's collision padding leaves, so the popup's width has to yield to the available width rather than match the input. */
export const LongList: Story = {
  globals: { viewport: { value: "mobile1" } },
  render: () => <Combobox label="Option" items={LONG_LIST_ITEMS} defaultOpen />,
  play: () => expectPopupWithinViewport("combobox-popup"),
};
