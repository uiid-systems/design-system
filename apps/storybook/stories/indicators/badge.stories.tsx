import type { Meta, StoryObj } from "@storybook/react-vite";
import { Group, Badge, Stack, Status } from "@uiid/design-system";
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

/** WCAG relative luminance of an opaque computed `rgb()` color. */
const luminance = (color: string) => {
  const [r, g, b] = color.match(/[\d.]+/g)!.map((channel) => {
    const c = Number(channel) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const TRANSPARENT = "rgba(0, 0, 0, 0)";

const meta = {
  title: "Indicators/Badge",
  component: Badge,
  tags: ["beta"],
  args: {},
  argTypes: {
    variant: {
      control: "select",
      options: [undefined, "solid", "subtle", "ghost"],
      table: { category: "Variants" },
    },
    family: {
      control: "select",
      options: [undefined, "sans", "serif", "mono"],
      table: { category: "Variants" },
    },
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

const variants = [undefined, "solid", "subtle", "ghost"] as const;

/* Every variant in both themes, uncolored and in each hue. */
export const Variants: Story = {
  render: (args) => (
    <Group gap={4}>
      {(["light", "dark"] as const).map((theme) => (
        <Stack key={theme} data-theme={theme} gap={2} p={4}>
          {[undefined, ...colors].map((color) => (
            <Group key={color ?? "uncolored"} gap={2} data-testid="row">
              {variants.map((variant) => (
                <Badge
                  key={variant ?? "unset"}
                  {...args}
                  color={color}
                  variant={variant}
                >
                  {variant ?? "unset"}
                </Badge>
              ))}
            </Group>
          ))}
        </Stack>
      ))}
    </Group>
  ),
  play: async ({ canvas }) => {
    const rows = canvas.getAllByTestId("row");
    await expect(rows).toHaveLength(2 * (colors.length + 1));
    let uncoloredText = "";
    for (const [index, row] of rows.entries()) {
      const page = getComputedStyle(
        row.closest("[data-theme]")!,
      ).backgroundColor;
      // `luminance` ignores alpha, so a lost page background must fail here.
      await expect(page).not.toBe(TRANSPARENT);
      const [unset, solid, subtle, ghost] = [...row.children].map((badge) => {
        const { backgroundColor: bg } = getComputedStyle(badge);
        const label = badge.querySelector('[data-slot="badge-text"]')!;
        return { bg, fg: getComputedStyle(label).color };
      });

      // Naming no variant is solid when uncolored and subtle in a hue.
      const uncolored = index % (colors.length + 1) === 0;
      await expect(unset).toEqual(uncolored ? solid : subtle);

      await expect(ghost.bg).toBe(TRANSPARENT);
      await expect(solid.bg).not.toBe(TRANSPARENT);
      await expect(subtle.bg).not.toBe(TRANSPARENT);
      await expect(solid.bg).not.toBe(subtle.bg);

      // Ghost keeps subtle's text, so in a hue it is that hue, not the shade.
      await expect(ghost.fg).toBe(subtle.fg);
      if (uncolored) uncoloredText = ghost.fg;
      else await expect(ghost.fg).not.toBe(uncoloredText);

      // WCAG AA for text, on the badge's own surface or the page behind it.
      for (const { bg, fg } of [solid, subtle, ghost]) {
        const surface = bg === TRANSPARENT ? page : bg;
        await expect(contrast(fg, surface)).toBeGreaterThanOrEqual(4.5);
      }
    }
  },
};

/* Mono digits share one width, so counts line up in a column. */
export const Counts: Story = {
  args: { variant: "solid", family: "mono", size: "small" },
  render: (args) => (
    <Stack gap={2} ax="start">
      {[111, 444, 888].map((count) => (
        <Badge
          key={count}
          {...args}
          role="status"
          aria-label={`${count} unread messages`}
        >
          {count}
        </Badge>
      ))}
    </Stack>
  ),
  play: async ({ canvas }) => {
    const badges = canvas.getAllByRole("status");
    await expect(badges).toHaveLength(3);
    // Many sans fonts also have equal-width digits, so check the family too.
    for (const badge of badges) {
      const label = badge.querySelector('[data-slot="badge-text"]')!;
      await expect(getComputedStyle(label).fontFamily).toContain("monospace");
    }
    const widths = badges.map((badge) => badge.getBoundingClientRect().width);
    for (const width of widths) {
      await expect(width).toBeCloseTo(widths[0], 1);
    }
  },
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
