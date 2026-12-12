import type { Meta, StoryObj } from "@storybook/react-vite";
import { Select, Stack } from "@uiid/design-system";
import { expect } from "storybook/test";

import * as Examples from "../../../../packages/forms/src/select/select.examples";
import { MOCK_SELECT_ITEMS } from "../../../../packages/forms/src/select/select.mocks";
import {
  expectAlignedSelectionVisible,
  expectPopupWithinViewport,
  LONG_LIST_ITEMS,
} from "./popup-bounds";

const meta = {
  title: "Forms/Select",
  component: Select,
  parameters: {
    actions: { argTypesRegex: "^on.*" },
  },
  args: {
    label: "Typeface",
    placeholder: "Select a typeface",
    items: MOCK_SELECT_ITEMS,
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
    variant: {
      control: "select",
      options: ["ghost"],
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
    backdrop: { control: "boolean", table: { category: "Toggles" } },

    onValueChange: { table: { category: "Events" } },
    onOpenChange: { table: { category: "Events" } },

    FieldProps: { control: "object", table: { category: "Subcomponents" } },
    TriggerProps: { control: "object", table: { category: "Subcomponents" } },
    PortalProps: { control: "object", table: { category: "Subcomponents" } },
    PositionerProps: {
      control: "object",
      table: { category: "Subcomponents" },
    },
    PopupProps: { control: "object", table: { category: "Subcomponents" } },
    ListProps: { control: "object", table: { category: "Subcomponents" } },
    ValueProps: { control: "object", table: { category: "Subcomponents" } },
    IconProps: { control: "object", table: { category: "Subcomponents" } },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { render: (args) => <Select {...args} /> };

export const WithLabel: Story = { render: () => <Examples.WithLabel /> };
export const Placeholder: Story = { render: () => <Examples.Placeholder /> };
export const Sizes: Story = { render: () => <Examples.Sizes /> };
export const Colors: Story = { render: () => <Examples.Colors /> };
export const BeforeAfterSlots: Story = {
  render: () => <Examples.BeforeAfterSlots />,
};
export const ItemContent: Story = { render: () => <Examples.ItemContent /> };
export const ItemNodes: Story = { render: () => <Examples.ItemNodes /> };
export const Multiple: Story = { render: () => <Examples.Multiple /> };
export const Ghost: Story = { render: () => <Examples.Ghost /> };
export const Fullwidth: Story = { render: () => <Examples.Fullwidth /> };
export const TruncatedValue: Story = {
  render: () => <Examples.TruncatedValue />,
};
export const Disabled: Story = { render: () => <Examples.Disabled /> };
export const Required: Story = { render: () => <Examples.Required /> };
export const Invalid: Story = { render: () => <Examples.Invalid /> };
export const Controlled: Story = { render: () => <Examples.Controlled /> };
export const Uncontrolled: Story = { render: () => <Examples.Uncontrolled /> };
export const Composed: Story = { render: () => <Examples.Composed /> };
export const ComposedGroups: Story = {
  render: () => <Examples.ComposedGroups />,
};
export const TriggerText: Story = {
  render: () => <Examples.TriggerText />,
};
export const Grouped: Story = { render: () => <Examples.Grouped /> };
export const Backdrop: Story = { render: () => <Examples.Backdrop /> };

/* A hundred options, anchored below the trigger, in a 320px viewport: the popup stays inside the viewport, its list scrolls with a visible scrollbar rather than scroll arrows, and a long option wraps. */
export const LongList: Story = {
  globals: { viewport: { value: "mobile1" } },
  render: () => (
    <Select
      label="Option"
      items={LONG_LIST_ITEMS.map((item) => ({ label: item, value: item }))}
      defaultOpen
      PositionerProps={{ alignItemWithTrigger: false }}
    />
  ),
  play: async () => {
    await expectPopupWithinViewport("select-popup");
    // A mounted scroll arrow makes Base UI hide the scrollbar unless the select
    // was opened by touch. `defaultOpen` leaves no open method, which Base UI
    // treats the same as a mouse, so this stands in for a mouse open.
    const listbox = document.querySelector<HTMLElement>(
      '[data-slot="select-popup"] [role="listbox"]',
    );
    expect(listbox).not.toHaveClass("base-ui-disable-scrollbar");
    expect(getComputedStyle(listbox!).scrollbarWidth).not.toBe("none");
  },
};

/* A hundred options aligned with a trigger in the lower half of the viewport, with a mid-list value selected: the popup keeps Base UI's height instead of the room above the trigger, stays inside the viewport, and the selected option is in view inside it. */
export const LongListAligned: Story = {
  globals: { viewport: { value: "tablet" } },
  render: () => (
    <Stack h="screen" ay="end" pb={64}>
      <Select
        label="Option"
        items={LONG_LIST_ITEMS.map((item) => ({ label: item, value: item }))}
        defaultValue="Option 50"
        defaultOpen
      />
    </Stack>
  ),
  play: () => expectAlignedSelectionVisible("select-popup"),
};
