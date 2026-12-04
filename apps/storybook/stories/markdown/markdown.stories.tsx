import type { Meta, StoryObj } from "@storybook/react-vite";
import { Markdown, Stack } from "@uiid/design-system";
import { expect } from "storybook/test";

import * as Examples from "../../../../packages/markdown/src/markdown/markdown.examples";

const meta = {
  title: "Markdown/Markdown",
  component: Markdown,
  args: {
    children: "Some **bold**, `inline code` and a [link](https://example.com).",
    streaming: false,
    reveal: false,
  },
  argTypes: {
    children: { control: "text", table: { category: "Content" } },
    streaming: { control: "boolean", table: { category: "Streaming" } },
    reveal: { control: "boolean", table: { category: "Streaming" } },
    overrides: { control: false, table: { category: "Content" } },
    render: { table: { disable: true } },
    ref: { table: { disable: true } },
    style: { table: { disable: true } },
    className: { table: { disable: true } },
  },
} satisfies Meta<typeof Markdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Basic: Story = {
  render: () => <Examples.Basic />,
};

export const Streaming: Story = {
  render: () => <Examples.Streaming />,
};

export const StreamingReveal: Story = {
  render: () => <Examples.StreamingReveal />,
};

const TABLES_WIDTH = 360;

/** A narrow table and a wide one in a 360px column: the wide one scrolls inside its scroller. */
export const Tables: Story = {
  render: () => (
    <Stack w={TABLES_WIDTH}>
      <Examples.Tables />
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const column = canvasElement.firstElementChild as HTMLElement;
    const scrollers = [
      ...canvasElement.querySelectorAll<HTMLElement>(
        '[role="region"][aria-label="Table"]',
      ),
    ];
    await expect(scrollers).toHaveLength(2);
    const [narrow, wide] = scrollers as [HTMLElement, HTMLElement];

    // The wide table scrolls inside its scroller; the column keeps its width.
    await expect(column.getBoundingClientRect().width).toBe(TABLES_WIDTH);
    await expect(wide.scrollWidth).toBeGreaterThan(wide.clientWidth);
    await expect(wide.getBoundingClientRect().width).toBeLessThanOrEqual(
      TABLES_WIDTH,
    );

    // The narrow table fits, and its scroller hugs it rather than filling the column.
    await expect(narrow.scrollWidth).toBeLessThanOrEqual(narrow.clientWidth);
    await expect(narrow.getBoundingClientRect().width).toBeLessThan(
      TABLES_WIDTH,
    );

    // The table stays a table, so its semantics survive.
    const table = narrow.querySelector("table")!;
    await expect(getComputedStyle(table).display).toBe("table");
    await expect(getComputedStyle(table).fontVariantNumeric).toBe(
      "tabular-nums",
    );

    // The agreed look: padding on the spacing scale, a 1px rule under each row, a heavier header.
    const cell = getComputedStyle(table.querySelector("td")!);
    await expect(cell.paddingTop).toBe("8px");
    await expect(cell.paddingLeft).toBe("12px");
    await expect(cell.borderBottomWidth).toBe("1px");
    await expect(cell.borderLeftWidth).toBe("0px");
    await expect(getComputedStyle(table.querySelector("th")!).fontWeight).toBe(
      "600",
    );
  },
};

export const ExternalLinks: Story = {
  render: () => <Examples.ExternalLinks />,
};
