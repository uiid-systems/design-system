import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SettingsIcon } from "@uiid/icons/settings";
import { PALETTE_HUES, paletteColorStyles } from "@uiid/tokens";

import { Card } from "./card";
import { CARD_DEFAULT_COLOR } from "./card.constants";
import type { CardProps } from "./card.types";

import styles from "./card.module.css";
import cardCss from "./card.module.css?raw";

const PADDING_KEYS = ["pt", "pb", "pl", "pr", "p", "px", "py"] as const;

/** The padding style props on `el`, by key. */
const padding = (el: Element | null) =>
  Object.fromEntries(
    PADDING_KEYS.flatMap((key) => {
      const value = el?.getAttribute(`data-ui-${key}`);
      return value == null ? [] : [[key, value]];
    }),
  );

/** All four sides at `n`, as Card writes them. */
const sides = (n: number) => {
  const value = String(n);
  return { pt: value, pb: value, pl: value, pr: value };
};

describe("Card", () => {
  it("renders the title and description slots", () => {
    render(<Card title="Card title" description="Supporting copy" />);

    expect(screen.getByRole("heading", { name: "Card title" })).toBeVisible();
    expect(screen.getByText("Supporting copy")).toBeVisible();
  });

  it.each([
    ["a number", 42],
    ["mixed text", ["Invoices ", 3]],
  ])("keeps %s title a heading", (_, title) => {
    render(<Card title={title} />);

    expect(screen.getByRole("heading")).toHaveAttribute(
      "data-slot",
      "card-title",
    );
  });

  /*
   * An icon or badge beside the text is block content, which does not belong
   * inside a heading. A composed title lays its pieces out as a centred row.
   */
  it("renders a composed title as a row, not a heading", () => {
    render(
      <Card
        title={
          <>
            <svg data-testid="icon" />
            Billing
          </>
        }
      />,
    );

    const title = screen.getByTestId("icon").parentElement;
    expect(title).toHaveAttribute("data-slot", "card-title");
    expect(title?.tagName).toBe("DIV");
    expect(title).toHaveAttribute("data-ui-gap", "2");
    expect(title).toHaveAttribute("data-ui-ay", "center");
    expect(title).toHaveAttribute("data-ui-size", "0");
    expect(title).toHaveAttribute("data-ui-weight", "bold");
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
  });

  it("renders the description a step below body size, at its own weight", () => {
    render(<Card title="Billing" description="Supporting copy" />);
    const description = screen.getByText("Supporting copy");

    expect(description).toHaveAttribute("data-ui-size", "-1");
    expect(description).not.toHaveAttribute("data-ui-weight");
  });

  it("takes the description's size and weight from DescriptionProps", () => {
    render(
      <Card
        description="Supporting copy"
        DescriptionProps={{ size: 1, weight: "bold" }}
      />,
    );
    const description = screen.getByText("Supporting copy");

    expect(description).toHaveAttribute("data-ui-size", "1");
    expect(description).toHaveAttribute("data-ui-weight", "bold");
  });

  it("renders a composed title row on TitleProps.render's element", () => {
    render(
      <Card
        title={
          <>
            <svg />
            Billing
          </>
        }
        TitleProps={{ render: <h2 /> }}
      />,
    );

    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading).toHaveAttribute("data-slot", "card-title");
    expect(heading).toHaveAttribute("data-ui-ay", "center");
  });

  /*
   * The test DOM loads no CSS, so these read the title icon rule off the
   * stylesheet source and run its selector against the rendered card.
   */
  describe("title icon size", () => {
    const source = cardCss.replace(/\/\*[\s\S]*?\*\//g, "");
    const [, rawSelector = "", declarations = ""] =
      source.match(
        /(:where\(\.card-lockup\b[^{}]*card-title[^{}]*svg[^{}]*)\{([^}]*)\}/,
      ) ?? [];
    /** The declarations, one per entry, so `width` can't match `min-width`. */
    const declarationList = declarations
      .split(";")
      .map((declaration) => declaration.trim())
      .filter(Boolean);

    /** Renders `icon` beside the text in a composed title. */
    const renderTitleIcon = (icon: React.ReactNode) =>
      render(
        <Card
          title={
            <>
              {icon}
              Billing
            </>
          }
        />,
      );
    /**
     * Splits `value` on its top-level `:where(…)` wrappers: `outside` is what
     * sits outside them, `unwrapped` is the selector with the wrappers removed
     * and their contents kept.
     */
    const splitWhere = (value: string) => {
      let depth = 0;
      let outside = "";
      let unwrapped = "";
      for (let i = 0; i < value.length; i += 1) {
        if (depth === 0 && value.startsWith(":where(", i)) {
          depth = 1;
          i += ":where(".length - 1;
          continue;
        }
        if (depth > 0) {
          if (value[i] === "(") depth += 1;
          if (value[i] === ")") depth -= 1;
          if (depth > 0) unwrapped += value[i];
          continue;
        }
        outside += value[i];
        unwrapped += value[i];
      }
      return { outside, unwrapped };
    };

    const { outside, unwrapped } = splitWhere(rawSelector.trim());
    /*
     * happy-dom drops combinators inside `:where()`, so the selector is matched
     * with its wrappers removed. They only zero the specificity, which the
     * test below checks on the source.
     */
    const selector = unwrapped.replace(
      /\.card-lockup\b/g,
      `.${styles["card-lockup"]}`,
    );

    it("sizes an svg in the title from --card-icon-size", () => {
      expect(declarationList).toContain("width: var(--card-icon-size)");
      expect(declarationList).toContain("height: var(--card-icon-size)");
    });

    /*
     * Zero specificity is what lets a class or style win. That holds for an
     * inline style and for unlayered CSS, or CSS in the same or a later layer;
     * a class in an earlier cascade layer still loses to this rule.
     */
    it("has zero specificity, so a class or style still sizes the icon", () => {
      expect(rawSelector.trim()).not.toBe("");
      expect(outside.trim()).toBe("");
    });

    it("matches an unsized icon in the title", () => {
      renderTitleIcon(<SettingsIcon data-testid="icon" />);

      expect(screen.getByTestId("icon").matches(selector)).toBe(true);
    });

    it("matches an svg with no width in the title", () => {
      renderTitleIcon(<svg data-testid="icon" />);

      expect(screen.getByTestId("icon").matches(selector)).toBe(true);
    });

    it("leaves an icon with an explicit size alone", () => {
      renderTitleIcon(<SettingsIcon data-testid="icon" size={32} />);

      expect(screen.getByTestId("icon").matches(selector)).toBe(false);
    });

    /*
     * Lucide writes 24 when `size` is unset, so `size={24}` can't be told
     * apart from an unsized icon and takes the card's size. Size a 24px icon
     * with a class or style instead.
     */
    it("treats size={24} as unsized", () => {
      renderTitleIcon(<SettingsIcon data-testid="icon" size={24} />);

      expect(screen.getByTestId("icon").matches(selector)).toBe(true);
    });

    /* Only a bare icon: one inside a Badge or Kbd in the title is theirs. */
    it("leaves an icon nested inside a title element alone", () => {
      renderTitleIcon(
        <span>
          <SettingsIcon data-testid="icon" />
        </span>,
      );

      expect(screen.getByTestId("icon").matches(selector)).toBe(false);
    });

    it("leaves an icon outside the title alone", () => {
      render(
        <Card title="Billing">{<SettingsIcon data-testid="icon" />}</Card>,
      );

      expect(screen.getByTestId("icon").matches(selector)).toBe(false);
    });
  });

  it("renders children in the body", () => {
    render(<Card title="Title">Body content</Card>);

    expect(screen.getByText("Body content")).toBeVisible();
  });

  /*
   * Slots mount on what React paints, not on truthiness: `0` is content, and
   * an empty list is not.
   */
  it("treats 0 as content and an empty list as nothing", () => {
    const { container } = render(
      <Card title={0} footer={[]}>
        {0}
      </Card>,
    );

    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent("0");
    expect(
      container.querySelector('[data-slot="card-inner-container"]'),
    ).toHaveTextContent("0");
    expect(container.querySelector('[data-slot="card-footer"]')).toBeNull();
    expect(screen.queryByRole("separator")).toBeNull();
  });

  it("stacks the title over the description, with the action after them", () => {
    const { container } = render(
      <Card title="Title" description="Description" action="Action" />,
    );
    const slots = (selector: string) =>
      Array.from(container.querySelector(selector)!.children, (el) =>
        el.getAttribute("data-slot"),
      );

    expect(slots('[data-slot="card-header"]')).toEqual([
      "card-lockup",
      "card-action",
    ]);
    expect(slots('[data-slot="card-lockup"]')).toEqual([
      "card-title",
      "card-description",
    ]);
  });

  it("centers the action on a lone title, and tops it beside a description", () => {
    const { container, rerender } = render(
      <Card title="Title" action="Action" />,
    );
    const header = container.querySelector('[data-slot="card-header"]');
    expect(header).toHaveAttribute("data-ui-ay", "center");

    rerender(<Card title="Title" description="Copy" action="Action" />);
    expect(header).toHaveAttribute("data-ui-ay", "start");
  });

  it("sets the description closer to the title than a shell does", () => {
    const { container, rerender } = render(
      <Card title="Title" description="Copy" />,
    );
    const lockup = () => container.querySelector('[data-slot="card-lockup"]');
    expect(lockup()).toHaveAttribute("data-ui-gap", "1");

    rerender(<Card variant="shell" title="Title" description="Copy" />);
    expect(lockup()).toHaveAttribute("data-ui-gap", "3");
  });

  it("renders no lockup for an action on its own", () => {
    const { container } = render(<Card action="Action" />);

    expect(container.querySelector('[data-slot="card-lockup"]')).toBeNull();
    expect(screen.getByText("Action")).toBeVisible();
  });

  it("builds a header for a description of 0 on its own", () => {
    const { container } = render(<Card description={0} />);

    expect(container.querySelector('[data-slot="card-header"]')).not.toBeNull();
    expect(
      container.querySelector('[data-slot="card-description"]'),
    ).toHaveTextContent("0");
  });

  it("keeps a 0 passed through a slot override", () => {
    const { container } = render(
      <Card title="Title" DescriptionProps={{ children: 0 }} />,
    );

    expect(
      container.querySelector('[data-slot="card-description"]'),
    ).toHaveTextContent("0");
  });

  it("lets a slot override's children replace the slot prop", () => {
    const { container } = render(
      <Card
        title="Title"
        description="From the prop"
        DescriptionProps={{ children: "From the override" }}
      />,
    );

    expect(
      container.querySelector('[data-slot="card-description"]'),
    ).toHaveTextContent(/^From the override$/);
  });

  it("collapses a slot holding a spent short-circuit or an empty string", () => {
    const { container } = render(
      <Card title="Title" description={false} action="" />,
    );

    expect(
      container.querySelector('[data-slot="card-description"]'),
    ).toBeNull();
    expect(container.querySelector('[data-slot="card-action"]')).toBeNull();
  });

  it("collapses a slot holding a list with nothing renderable in it", () => {
    const show = false as boolean;
    const { container } = render(
      <Card
        title="Title"
        action={[]}
        description={[show && <span key="a" />]}
      />,
    );

    expect(container.querySelector('[data-slot="card-action"]')).toBeNull();
    expect(
      container.querySelector('[data-slot="card-description"]'),
    ).toBeNull();
  });

  it("fills a slot from a list holding one renderable entry", () => {
    const show = false as boolean;
    const { container } = render(
      <Card
        title="Title"
        footer={[
          show && <span key="a">Skipped</span>,
          <span key="b">Kept</span>,
        ]}
      />,
    );

    expect(
      container.querySelector('[data-slot="card-footer"]'),
    ).toHaveTextContent(/^Kept$/);
  });

  it("grows its body with the card, unless InnerContainerProps opts out", () => {
    const body = (el: HTMLElement) =>
      el.querySelector('[data-slot="card-inner-container"]');

    const { container, rerender } = render(
      <Card grow title="Title">
        Body
      </Card>,
    );
    expect(container.firstElementChild).toHaveAttribute("data-ui-grow", "");
    expect(body(container)).toHaveAttribute("data-ui-grow", "");

    rerender(
      <Card grow title="Title" InnerContainerProps={{ grow: false }}>
        Body
      </Card>,
    );
    expect(body(container)).not.toHaveAttribute("data-ui-grow");
  });

  it("fills the thumbnail's width with w, which ThumbnailProps can override", () => {
    const thumbnail = (container: HTMLElement) =>
      container.querySelector('[data-slot="card-thumbnail"]');
    const { container, rerender } = render(
      <Card thumbnail={<img alt="" />}>Body</Card>,
    );
    expect(thumbnail(container)).toHaveAttribute("data-ui-w", "full");

    rerender(
      <Card thumbnail={<img alt="" />} ThumbnailProps={{ w: undefined }}>
        Body
      </Card>,
    );
    expect(thumbnail(container)).toHaveAttribute("data-ui-w", "full");

    rerender(
      <Card thumbnail={<img alt="" />} ThumbnailProps={{ w: 200 }}>
        Body
      </Card>,
    );
    expect(thumbnail(container)).toHaveAttribute("data-ui-w", "200");

    rerender(
      <Card thumbnail={<img alt="" />} ThumbnailProps={{ w: null }}>
        Body
      </Card>,
    );
    expect(thumbnail(container)).not.toHaveAttribute("data-ui-w");
  });

  it("renders the footer slot", () => {
    render(<Card title="Title" footer={<span>Footer content</span>} />);

    expect(screen.getByText("Footer content")).toBeVisible();
  });

  it("leaves out the footer divider unless FooterProps turns it on", () => {
    const { rerender } = render(<Card title="Title" footer="Footer" />);
    expect(screen.queryByRole("separator")).toBeNull();

    rerender(
      <Card title="Title" footer="Footer" FooterProps={{ separator: true }} />,
    );
    expect(screen.getByRole("separator")).toBeInTheDocument();
  });

  it("has a shadow by default and drops it for shadow={false}", () => {
    const { container, rerender } = render(<Card title="Title" />);
    const card = () => container.firstElementChild;

    expect(card()).toHaveClass(styles.shadow);
    expect(card()).not.toHaveAttribute("shadow");

    rerender(<Card title="Title" shadow={false} />);
    expect(card()).not.toHaveClass(styles.shadow);
  });

  it("puts the root's style and handlers on the container", async () => {
    const onClick = vi.fn();
    const { container } = render(
      <Card title="Title" style={{ color: "red" }} onClick={onClick} />,
    );
    const card = container.firstElementChild as HTMLElement;

    expect(card).toHaveAttribute("data-slot", "card-container");
    expect(card).toHaveStyle({ color: "red" });
    await userEvent.click(card);
    expect(onClick).toHaveBeenCalledOnce();
  });

  /*
   * The surface is always a palette hue, so a Card with no `color` still
   * carries the class the --palette-* names hang off. Without it the card
   * renders with no background at all.
   */
  it("applies the default palette hue when no color is passed", () => {
    const { container } = render(<Card title="Title" />);

    expect(container.firstElementChild).toHaveClass(
      `palette-${CARD_DEFAULT_COLOR}`,
    );
  });

  // Driven off the palette itself, so a new hue is covered automatically.
  it.each(PALETTE_HUES)("applies the palette surface for color=%s", (color) => {
    const { container } = render(<Card title="Title" color={color} />);

    expect(container.firstElementChild).toHaveClass(paletteColorStyles[color]);
  });

  /*
   * Card resolves its padding per side so it can publish the inline sides as
   * --card-padding-inline-start/-end for children that reach its edge.
   */
  describe("padding", () => {
    const root = (container: HTMLElement) =>
      container.firstElementChild as HTMLElement;
    const vars = (container: HTMLElement) => ({
      start: root(container).style.getPropertyValue(
        "--card-padding-inline-start",
      ),
      end: root(container).style.getPropertyValue("--card-padding-inline-end"),
    });
    const inline = (n: number) => `calc(${n} * var(--spacing-inline))`;

    it("leaves the default padding and its variables to the stylesheet", () => {
      const { container } = render(<Card title="Title">Body</Card>);

      expect(padding(root(container))).toEqual({});
      expect(vars(container)).toEqual({ start: "", end: "" });
    });

    it("publishes only the inline sides a source set", () => {
      const { container } = render(<Card pl={2}>Body</Card>);

      expect(vars(container)).toEqual({ start: inline(2), end: "" });
    });

    it("publishes p, px, pl and pr as the inline padding variables", () => {
      const { container, rerender } = render(<Card p={6}>Body</Card>);
      expect(vars(container)).toEqual({ start: inline(6), end: inline(6) });

      rerender(<Card p={0}>Body</Card>);
      expect(vars(container)).toEqual({ start: inline(0), end: inline(0) });

      rerender(
        <Card p={6} px={2}>
          Body
        </Card>,
      );
      expect(vars(container)).toEqual({ start: inline(2), end: inline(2) });

      rerender(
        <Card px={3} pl={2} pr={4}>
          Body
        </Card>,
      );
      expect(vars(container)).toEqual({ start: inline(2), end: inline(4) });
      expect(padding(root(container))).toEqual({ pl: "2", pr: "4" });
    });

    it("resolves each side, so a side prop beats its axis and the axis beats p", () => {
      const { container } = render(
        <Card p={6} py={2} pl={1}>
          Body
        </Card>,
      );

      expect(padding(root(container))).toEqual({
        pt: "2",
        pb: "2",
        pl: "1",
        pr: "6",
      });
    });

    it("lets props override the shell's padding", () => {
      const { container, rerender } = render(<Card variant="shell">Body</Card>);
      expect(vars(container)).toEqual({ start: inline(6), end: inline(6) });

      rerender(
        <Card variant="shell" p={2}>
          Body
        </Card>,
      );
      expect(vars(container)).toEqual({ start: inline(2), end: inline(2) });

      rerender(
        <Card variant="shell" px={1}>
          Body
        </Card>,
      );
      expect(vars(container)).toEqual({ start: inline(1), end: inline(1) });
      expect(padding(root(container))).toEqual({
        ...sides(6),
        pl: "1",
        pr: "1",
      });
    });

    it("treats an undefined value as unset, so the next source applies", () => {
      const { container } = render(
        <Card variant="shell" p={undefined} px={undefined}>
          Body
        </Card>,
      );

      expect(padding(root(container))).toEqual(sides(6));
      expect(vars(container)).toEqual({ start: inline(6), end: inline(6) });
    });

    it("lets a caller's style override the variables", () => {
      const { container } = render(
        <Card
          p={2}
          style={
            { "--card-padding-inline-start": "0px" } as React.CSSProperties
          }
        >
          Body
        </Card>,
      );

      expect(vars(container)).toEqual({ start: "0px", end: inline(2) });
    });
  });

  describe('variant="shell"', () => {
    it("defaults to a full-width, p={6} / gap={6} page area", () => {
      const { container } = render(
        <Card variant="shell" title="Overview">
          <div>One</div>
          <div>Two</div>
        </Card>,
      );
      const root = container.firstElementChild;

      expect(root).toHaveAttribute("data-variant", "shell");
      expect(root).toHaveAttribute("data-ui-w", "full");
      expect(padding(root)).toEqual(sides(6));
      expect(root).toHaveAttribute("data-ui-gap", "6");
      expect(
        container.querySelector('[data-slot="card-inner-container"]'),
      ).toHaveAttribute("data-ui-gap", "6");
    });

    it("lets p, gap, w and the body gap override the defaults", () => {
      const { container } = render(
        <Card
          variant="shell"
          p={2}
          gap={3}
          w={480}
          InnerContainerProps={{ gap: 1 }}
        >
          Body
        </Card>,
      );
      const root = container.firstElementChild;

      expect(padding(root)).toEqual(sides(2));
      expect(root).toHaveAttribute("data-ui-gap", "3");
      expect(root).toHaveAttribute("data-ui-w", "480");
      expect(
        container.querySelector('[data-slot="card-inner-container"]'),
      ).toHaveAttribute("data-ui-gap", "1");
    });

    it("renders a plain-text title as an <h2> page heading", () => {
      render(<Card variant="shell" title="Overview" />);
      const title = screen.getByRole("heading", { level: 2, name: "Overview" });

      expect(title).toHaveAttribute("data-ui-size", "4");
      expect(title).toHaveAttribute("data-ui-weight", "medium");
    });

    it("keeps the page header's description at body size", () => {
      render(
        <Card variant="shell" title="Overview" description="Supporting copy" />,
      );
      const description = screen.getByText("Supporting copy");

      expect(description).toHaveAttribute("data-ui-size", "0");
    });

    it("lets TitleProps override the heading level and ramp", () => {
      render(
        <Card
          variant="shell"
          title="Overview"
          TitleProps={{ render: <h1 />, size: 3 }}
        />,
      );
      const title = screen.getByRole("heading", { level: 1 });

      expect(title).toHaveAttribute("data-ui-size", "3");
      expect(title).toHaveAttribute("data-ui-weight", "medium");
    });

    it("keeps a composed title a row", () => {
      render(
        <Card
          variant="shell"
          title={
            <>
              <svg />
              Overview
            </>
          }
        />,
      );

      expect(screen.queryByRole("heading")).toBeNull();
    });

    it("stays transparent until color is set", () => {
      const { container, rerender } = render(
        <Card variant="shell" title="Overview" />,
      );
      expect(container.firstElementChild?.className).not.toMatch(/palette-/);

      rerender(<Card variant="shell" title="Overview" color="blue" />);
      expect(container.firstElementChild).toHaveClass("palette-blue");
    });
  });
});

/*
 * Type-level only: `pnpm typecheck` fails if a directive goes unused. Card
 * spreads its own props onto the container, so every key the container takes
 * is owned and there is no ContainerProps slot left to pass one through.
 */
describe("Card slot props", () => {
  it("rejects a container prop passed through ContainerProps", () => {
    void (
      <Card
        title="Title"
        // @ts-expect-error -- ContainerProps no longer exists; pass `p` on Card
        ContainerProps={{ p: 2 }}
      />
    );
  });

  it("rejects the children Card fills in its thumbnail, footer and body", () => {
    void (
      <Card
        thumbnail="Thumb"
        // @ts-expect-error -- `thumbnail` is the thumbnail's content
        ThumbnailProps={{ children: "Other" }}
      />
    );
    void (
      <Card
        footer="Footer"
        // @ts-expect-error -- `footer` is the footer's content
        FooterProps={{ children: "Other" }}
      />
    );
    void (
      <Card
        // @ts-expect-error -- Card's `children` are the body's content
        InnerContainerProps={{ children: "Other" }}
      >
        Body
      </Card>
    );
  });
});

describe("Card slot children", () => {
  // Untyped on purpose: the types reject these keys, so this pins what a
  // caller without the types gets.
  const untyped = <T,>(slot: Record<string, unknown>) => slot as T;

  it("keeps the top-level thumbnail, footer and body over slot children", () => {
    render(
      <Card
        thumbnail="Thumb"
        footer="Footer"
        ThumbnailProps={untyped<CardProps["ThumbnailProps"]>({
          children: "Slot thumbnail",
        })}
        FooterProps={untyped<CardProps["FooterProps"]>({
          children: "Slot footer",
        })}
        InnerContainerProps={untyped<CardProps["InnerContainerProps"]>({
          children: "Slot body",
        })}
      >
        Body
      </Card>,
    );

    expect(screen.getByText("Thumb")).toBeInTheDocument();
    expect(screen.getByText("Footer")).toBeInTheDocument();
    expect(screen.getByText("Body")).toBeInTheDocument();
    expect(screen.queryByText(/Slot/)).not.toBeInTheDocument();
  });
});
