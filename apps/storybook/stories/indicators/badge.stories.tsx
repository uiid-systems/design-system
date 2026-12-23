import type { Meta, StoryObj } from "@storybook/react-vite";
import { Group, Badge, Stack, Status } from "@uiid/design-system";
import { CircleAlertIcon } from "@uiid/icons/circle-alert";
import { CircleCheckIcon } from "@uiid/icons/circle-check";
import { ClockIcon } from "@uiid/icons/clock";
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

/**
 * WCAG relative luminance of an opaque color. Painting it first turns any
 * computed format into sRGB bytes: a `color-mix()` computes to `oklab()`.
 */
const luminance = (color: string) => {
  const context = document.createElement("canvas").getContext("2d")!;
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const [r, g, b] = [...context.getImageData(0, 0, 1, 1).data].map((byte) => {
    const c = byte / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const TRANSPARENT = "rgba(0, 0, 0, 0)";

const colors = [
  "neutral",
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "indigo",
  "purple",
] as const;

const variants = ["solid", "subtle", "ghost"] as const;

const sizes = ["small", "medium", "large"] as const;

const meta = {
  title: "Indicators/Badge",
  component: Badge,
  tags: ["beta"],
  args: { children: "Badge" },
  argTypes: {
    children: { control: "text" },
    variant: {
      control: "select",
      options: variants,
      table: { category: "Variants" },
    },
    family: {
      control: "select",
      options: [undefined, "sans", "serif", "mono"],
      table: { category: "Variants" },
    },
    size: {
      control: "select",
      options: sizes,
      table: { category: "Variants" },
    },
    color: {
      control: "select",
      options: [undefined, ...colors],
      table: { category: "Variants" },
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "Badge" };

/* Solid is the default. Without a color, each variant uses the page's own shades. */
export const Variants: Story = {
  render: () => (
    <Group gap={2} ay="center">
      {variants.map((variant) => (
        <Badge key={variant} variant={variant}>
          {variant}
        </Badge>
      ))}
    </Group>
  ),
};

/* The size sets the padding; the label stays the same. */
export const Sizes: Story = {
  render: () => (
    <Group gap={2} ay="center">
      {sizes.map((size) => (
        <Badge key={size} size={size}>
          {size}
        </Badge>
      ))}
    </Group>
  ),
};

/* Every variant, uncolored and in each hue, in both themes. */
export const Colors: Story = {
  render: () => (
    <Stack gap={0} ax="start">
      {(["light", "dark"] as const).map((theme) => (
        <Stack key={theme} data-theme={theme} gap={3} p={4}>
          {variants.map((variant) => (
            <Group key={variant} gap={2} data-testid={variant}>
              {[undefined, ...colors].map((color) => (
                <Badge
                  key={color ?? "uncolored"}
                  color={color}
                  variant={variant}
                >
                  {color ?? "none"}
                </Badge>
              ))}
            </Group>
          ))}
        </Stack>
      ))}
    </Stack>
  ),
  play: async ({ canvas }) => {
    for (const variant of variants) {
      const rows = canvas.getAllByTestId(variant);
      await expect(rows).toHaveLength(2);
      for (const row of rows) {
        const page = getComputedStyle(
          row.closest("[data-theme]")!,
        ).backgroundColor;
        // `luminance` ignores alpha, so a lost page background must fail here.
        await expect(page).not.toBe(TRANSPARENT);
        await expect(row.children).toHaveLength(colors.length + 1);

        // A hue must replace the uncolored greys. `.variant-subtle` and
        // `.colored` are equally specific, so only their order decides that.
        const paint = (badge: Element) => ({
          bg: getComputedStyle(badge).backgroundColor,
          fg: getComputedStyle(badge.querySelector('[data-slot="badge-text"]')!)
            .color,
        });
        const [uncolored, ...hued] = [...row.children].map(paint);
        for (const { bg, fg } of hued) {
          await expect(fg).not.toBe(uncolored.fg);
          if (variant !== "ghost") await expect(bg).not.toBe(uncolored.bg);
        }

        for (const badge of row.children) {
          const {
            backgroundColor: bg,
            borderTopColor: border,
            borderTopWidth,
          } = getComputedStyle(badge);
          const label = badge.querySelector('[data-slot="badge-text"]')!;
          const surface = bg === TRANSPARENT ? page : bg;

          // Every variant reserves the border, so they are all one size.
          await expect(borderTopWidth).toBe("1px");
          if (variant === "subtle") {
            await expect(border).not.toBe(TRANSPARENT);
            await expect(border).not.toBe(bg);
          } else {
            await expect(border).toBe(TRANSPARENT);
          }
          if (variant === "ghost") await expect(bg).toBe(TRANSPARENT);
          else await expect(contrast(surface, page)).toBeGreaterThan(1.05);

          // WCAG AA for text, on the badge's own surface or the page behind it.
          await expect(
            contrast(getComputedStyle(label).color, surface),
          ).toBeGreaterThanOrEqual(4.5);
        }
      }
    }
  },
};

/* A mono label lines figures up: changes, counts and versions. */
export const Mono: Story = {
  render: () => (
    <Group gap={8} ay="start">
      <Stack gap={2} ax="end">
        <Badge family="mono" color="green">
          +12.4%
        </Badge>
        <Badge family="mono" color="red">
          -3.1%
        </Badge>
        <Badge family="mono" color="green">
          +0.8%
        </Badge>
      </Stack>
      <Stack gap={2} ax="end">
        {[111, 444, 888].map((count) => (
          <Badge
            key={count}
            family="mono"
            size="small"
            role="status"
            aria-label={`${count} unread messages`}
          >
            {count}
          </Badge>
        ))}
      </Stack>
      <Stack gap={2} ax="start">
        <Badge family="mono">v2.1.0</Badge>
        <Badge family="mono" color="blue">
          v2.2.0-beta
        </Badge>
      </Stack>
    </Group>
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
  render: () => (
    <Stack gap={3}>
      {variants.map((variant) => (
        <Group key={variant} gap={2} ay="center">
          <Badge variant={variant} color="green">
            <CircleCheckIcon />
            Paid
          </Badge>
          <Badge variant={variant} color="orange">
            <ClockIcon />
            Pending
          </Badge>
          <Badge variant={variant} color="red">
            <CircleAlertIcon />
            Overdue
          </Badge>
        </Group>
      ))}
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const labels = [
      ...canvasElement.querySelectorAll('[data-slot="badge-text"]'),
    ];
    await expect(labels).toHaveLength(3 * variants.length);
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

/* A dot-only Status lines up with the label. Subtle keeps the dot visible. */
export const WithStatus: Story = {
  render: () => (
    <Group gap={2} ay="center">
      <Badge variant="subtle">
        <Status color="green" />
        Active
      </Badge>
      <Badge variant="subtle">
        <Status color="orange" pulse />
        Syncing
      </Badge>
      <Badge variant="subtle">
        <Status color="red" />
        Failed
      </Badge>
      <Badge variant="subtle">
        <Status />
        Inactive
      </Badge>
    </Group>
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
