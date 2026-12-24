import type { Meta, StoryObj } from "@storybook/react-vite";
import { Combobox } from "@uiid/design-system";
import { expect, screen, userEvent, waitFor, within } from "storybook/test";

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
/* "holl" is in no label, only in a keyword. The popup is portalled, so its options are looked up on the document. */
export const Keywords: Story = {
  render: () => <Examples.Keywords />,
  play: async () => {
    await userEvent.type(screen.getByRole("combobox"), "holl");
    await waitFor(() => {
      const options = screen.getAllByRole("option");
      expect(options).toHaveLength(1);
      expect(options[0]).toHaveTextContent("Netherlands");
    });
  },
};
export const Sizes: Story = { render: () => <Examples.Sizes /> };

/* Opens each combobox in turn. At every size the rows, the status line and, once nothing matches, the empty message share one text size and inset with the input above them. */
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
      // Read now: a computed style is live, and the rows go once nothing matches.
      const { paddingLeft, paddingTop } = getComputedStyle(
        find("combobox-item")!,
      );
      const label = find("combobox-item")!.querySelector<HTMLElement>(
        '[data-slot="list-text-label"]',
      )!;
      expect(getComputedStyle(label).fontSize).toBe(control.fontSize);

      const popup = getComputedStyle(find("combobox-popup")!);
      expect(parseFloat(popup.paddingLeft) + parseFloat(paddingLeft)).toBe(
        parseFloat(control.paddingLeft),
      );

      const expectRowBox = (slot: string) => {
        const part = getComputedStyle(find(slot)!);
        expect(part.fontSize).toBe(control.fontSize);
        expect(part.paddingLeft).toBe(paddingLeft);
        expect(part.paddingTop).toBe(paddingTop);
      };
      expectRowBox("combobox-status");

      await userEvent.keyboard("zzz");
      await waitFor(() =>
        expect(find("combobox-empty")).toHaveTextContent("No results found."),
      );
      expectRowBox("combobox-empty");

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

/* Every row holds a check; only the selected row's is visible, and it moves with the selection. */
export const CustomRows: Story = {
  render: () => <Examples.CustomRows />,
  play: async ({ canvas }) => {
    const open = async () => {
      await userEvent.click(canvas.getByRole("combobox"));
      await screen.findByRole("option", { name: /Ada Lovelace/ });
    };
    const expectCheck = (name: RegExp, visibility: "visible" | "hidden") => {
      const check = screen
        .getByRole("option", { name })
        .querySelector<HTMLElement>('[data-slot="combobox-item-indicator"]');
      expect(check).not.toBeNull();
      expect(getComputedStyle(check!).visibility).toBe(visibility);
    };

    await open();
    expectCheck(/Ada Lovelace/, "visible");
    expectCheck(/Grace Hopper/, "hidden");

    await userEvent.click(screen.getByRole("option", { name: /Grace Hopper/ }));
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
    expect(canvas.getByRole("combobox")).toHaveValue("Grace Hopper");

    await open();
    expectCheck(/Grace Hopper/, "visible");
    expectCheck(/Ada Lovelace/, "hidden");
  },
};
export const Grouped: Story = { render: () => <Examples.Grouped /> };
export const Backdrop: Story = { render: () => <Examples.Backdrop /> };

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

/* With no cap, a popup whose rows are narrower than its input is as wide as the input, not its content or the room on screen. */
export const PopupMatchesInput: Story = {
  render: () => (
    <Combobox label="Fruit" items={MOCK_COMBOBOX_ITEMS} w={256} defaultOpen />
  ),
  play: async ({ canvasElement }) => {
    const group = canvasElement.querySelector<HTMLElement>(
      '[data-slot="combobox-input-group"]',
    );
    expect(group!.offsetWidth).toBe(256);
    await waitFor(() => {
      const popup = document.querySelector<HTMLElement>(
        '[data-slot="combobox-popup"]',
      );
      expect(popup).not.toBeNull();
      const style = getComputedStyle(popup!);
      const available = style.getPropertyValue("--available-width");
      expect(style.getPropertyValue("--anchor-width")).not.toBe("");
      expect(parseFloat(available)).toBeGreaterThan(256);
      expect(popup!.offsetWidth).toBe(256);
    });
  },
};
