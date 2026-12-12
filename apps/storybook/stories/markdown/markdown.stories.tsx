import type { Meta, StoryObj } from "@storybook/react-vite";
import { Message, MessageContent } from "@uiid/ai";
import { Markdown, Stack } from "@uiid/design-system";
import { expect, userEvent } from "storybook/test";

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

/** Whether an element's text lays out on one line. */
const isOneLine = (el: Element) => {
  const range = document.createRange();
  range.selectNodeContents(el);
  return (
    new Set([...range.getClientRects()].map((rect) => rect.top)).size === 1
  );
};

/**
 * The two table scrollers of `Examples.Tables` inside `column`: the wide one really scrolls
 * sideways, nothing spills out of the column, no header cell wraps, and the narrow one fits and
 * hugs its table.
 */
const expectTablesScroll = async (column: HTMLElement) => {
  const scrollers = [
    ...column.querySelectorAll<HTMLElement>(
      '[role="group"][aria-label="Table"]',
    ),
  ];
  await expect(scrollers).toHaveLength(2);
  const [narrow, wide] = scrollers as [HTMLElement, HTMLElement];

  // The wide table overflows its scroller, which scrolls it; nothing spills past the column.
  await expect(wide.scrollWidth).toBeGreaterThan(wide.clientWidth);
  wide.scrollLeft = 100;
  await expect(wide.scrollLeft).toBeGreaterThan(0);
  wide.scrollLeft = 0;
  await expect(column.scrollWidth).toBeLessThanOrEqual(column.clientWidth);

  // Its cells keep their real width: a long number stays on one line rather than breaking.
  const total = [...wide.querySelectorAll("td")].find(
    (td) => td.textContent === "1,798,810",
  )!;
  await expect(isOneLine(total)).toBe(true);

  // Header cells never wrap, so a multi-word header such as "Sales region" stays on one line and
  // the table scrolls sooner instead.
  for (const th of column.querySelectorAll("th")) {
    await expect(isOneLine(th)).toBe(true);
  }

  // The narrow table fits, and its scroller hugs it rather than filling the column.
  await expect(narrow.scrollWidth).toBeLessThanOrEqual(narrow.clientWidth);
  await expect(narrow.getBoundingClientRect().width).toBeLessThan(
    column.clientWidth,
  );

  return { narrow, wide };
};

/** A narrow table and a wide one in a 360px column: the wide one scrolls inside its scroller. */
export const Tables: Story = {
  render: () => (
    <Stack w={TABLES_WIDTH}>
      <Examples.Tables />
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const column = canvasElement.firstElementChild as HTMLElement;
    const { narrow, wide } = await expectTablesScroll(column);

    // A keyboard reaches the wide scroller, and it shows the focus ring.
    await userEvent.tab();
    await userEvent.tab();
    await expect(wide).toHaveFocus();
    await expect(getComputedStyle(wide).outlineStyle).not.toBe("none");
    wide.blur();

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

/**
 * The same tables in an assistant turn at 360px. `MessageContent` breaks long words anywhere,
 * which must not reach the table's cells, or the wide table would squeeze instead of scrolling.
 */
export const TablesInMessage: Story = {
  render: () => (
    <Stack w={TABLES_WIDTH}>
      <Message from="assistant">
        <MessageContent>
          <Examples.Tables />
        </MessageContent>
      </Message>
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    await expectTablesScroll(canvasElement.firstElementChild as HTMLElement);
  },
};

export const ExternalLinks: Story = {
  render: () => <Examples.ExternalLinks />,
};
