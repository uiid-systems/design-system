import type { Meta, StoryObj } from "@storybook/react-vite";
import { Combobox } from "@uiid/design-system";
import { expect, userEvent, waitFor } from "storybook/test";

import * as Examples from "../../../../packages/forms/src/combobox/combobox.examples";
import { MOCK_COMBOBOX_ITEMS } from "../../../../packages/forms/src/combobox/combobox.mocks";
import { expectPopupWithinViewport, LONG_LIST_ITEMS } from "./popup-bounds";

import styles from "./combobox.stories.module.css";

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

/* Opens each combobox in turn. At every size the rows, the status line and the empty message share one text size and inset with the input above them. */
export const PopupSizes: Story = {
  render: () => <Examples.PopupSizes />,
  play: async ({ canvasElement }) => {
    const find = (slot: string) =>
      document.querySelector<HTMLElement>(`[data-slot="${slot}"]`);
    const inputs = canvasElement.querySelectorAll<HTMLElement>(
      '[data-slot="combobox-input"]',
    );
    expect(inputs).toHaveLength(3);

    for (const input of inputs) {
      await userEvent.click(input);
      await waitFor(() => expect(find("combobox-item")).not.toBeNull());

      const control = getComputedStyle(input);
      const item = getComputedStyle(find("combobox-item")!);
      const label = find("combobox-item")!.querySelector<HTMLElement>(
        '[data-slot="list-text-label"]',
      )!;
      expect(getComputedStyle(label).fontSize).toBe(control.fontSize);

      const popup = getComputedStyle(find("combobox-popup")!);
      expect(parseFloat(popup.paddingLeft) + parseFloat(item.paddingLeft)).toBe(
        parseFloat(control.paddingLeft),
      );

      for (const slot of ["combobox-status", "combobox-empty"]) {
        const part = getComputedStyle(find(slot)!);
        expect(part.fontSize).toBe(control.fontSize);
        expect(part.paddingLeft).toBe(item.paddingLeft);
        expect(part.paddingTop).toBe(item.paddingTop);
      }

      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(find("combobox-popup")).toBeNull());
    }
  },
};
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

/* A hundred options in a 320px viewport: the popup stays inside the viewport, its list scrolls, and a long option wraps. The input fills the viewport edge to edge, wider than the room Base UI's collision padding leaves, so the popup's width has to yield to the available width rather than match the input. */
export const LongList: Story = {
  globals: { viewport: { value: "mobile1" } },
  render: () => <Combobox label="Option" items={LONG_LIST_ITEMS} defaultOpen />,
  play: () => expectPopupWithinViewport("combobox-popup"),
};

/* A cap narrower than the input wins over the popup's usual minimum, the input's own width. `offsetWidth` ignores the scale of the open transition. */
export const PopupMaxWidth: Story = {
  render: () => (
    <Combobox
      label="Fruit"
      items={MOCK_COMBOBOX_ITEMS}
      defaultOpen
      PopupProps={{ className: styles["capped"] }}
    />
  ),
  play: async ({ canvasElement }) => {
    const input = canvasElement.querySelector<HTMLElement>(
      '[data-slot="input-wrapper"]',
    );
    expect(input!.offsetWidth).toBeGreaterThan(256);
    await waitFor(() => {
      const popup = document.querySelector<HTMLElement>(
        '[data-slot="combobox-popup"]',
      );
      expect(popup).not.toBeNull();
      expect(popup!.offsetWidth).toBe(256);
    });
  },
};
