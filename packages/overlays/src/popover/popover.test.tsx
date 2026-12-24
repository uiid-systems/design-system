import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useRef, useState } from "react";
import { afterEach, describe, it, expect, vi } from "vitest";

import { Popover } from "./popover";
import type { PopoverProps } from "./popover.types";

import styles from "./popover.module.css";
import css from "./popover.module.css?raw";

/* Stand-ins for `Button` and `Text`: a component that renders a real <button>
   and one that renders a <span>. */
const ButtonLike = (props: React.ComponentProps<"button">) => (
  <button type="button" {...props} />
);
const TextLike = (props: React.ComponentProps<"span">) => <span {...props} />;

describe("Popover", () => {
  // ============================================
  // RENDERING
  // ============================================

  it("renders the trigger element", () => {
    render(
      <Popover trigger={<button>Open popover</button>}>
        Popover content
      </Popover>,
    );

    expect(
      screen.getByRole("button", { name: "Open popover" }),
    ).toBeInTheDocument();
  });

  it("does not show popover content initially", () => {
    render(
      <Popover trigger={<button>Open popover</button>}>
        Popover content
      </Popover>,
    );

    expect(screen.queryByText("Popover content")).not.toBeInTheDocument();
  });

  // ============================================
  // CLICK INTERACTION
  // ============================================

  it("opens popover on trigger click", async () => {
    const user = userEvent.setup();

    render(
      <Popover trigger={<button>Open popover</button>}>
        Popover content
      </Popover>,
    );

    await user.click(screen.getByRole("button", { name: "Open popover" }));

    await waitFor(() => {
      expect(screen.getByText("Popover content")).toBeInTheDocument();
    });
  });

  it("closes popover when clicking trigger again", async () => {
    const user = userEvent.setup();

    render(
      <Popover trigger={<button>Open popover</button>}>
        Popover content
      </Popover>,
    );

    const trigger = screen.getByRole("button", { name: "Open popover" });

    await user.click(trigger);
    await waitFor(() => {
      expect(screen.getByText("Popover content")).toBeInTheDocument();
    });

    await user.click(trigger);
    await waitFor(() => {
      expect(screen.queryByText("Popover content")).not.toBeInTheDocument();
    });
  });

  it("closes popover when clicking outside", async () => {
    const user = userEvent.setup();

    render(
      <>
        <Popover trigger={<button>Open popover</button>}>
          Popover content
        </Popover>
        <button>Outside button</button>
      </>,
    );

    await user.click(screen.getByRole("button", { name: "Open popover" }));
    await waitFor(() => {
      expect(screen.getByText("Popover content")).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: "Outside button" }));
    await waitFor(() => {
      expect(screen.queryByText("Popover content")).not.toBeInTheDocument();
    });
  });

  // ============================================
  // TRIGGER
  // ============================================

  it("gives a non-button intrinsic trigger button semantics", async () => {
    const user = userEvent.setup();
    render(<Popover trigger={<span>Open</span>}>Popover content</Popover>);

    const trigger = screen.getByRole("button", { name: "Open" });
    expect(trigger.tagName).toBe("SPAN");

    trigger.focus();
    await user.keyboard("{Enter}");
    expect(await screen.findByText("Popover content")).toBeInTheDocument();
  });

  it("keeps a component trigger native by default", async () => {
    const user = userEvent.setup();
    render(
      <Popover trigger={<ButtonLike>Open</ButtonLike>}>
        Popover content
      </Popover>,
    );

    const trigger = screen.getByRole("button", { name: "Open" });
    expect(trigger.tagName).toBe("BUTTON");
    expect(trigger).not.toHaveAttribute("role");

    trigger.focus();
    await user.keyboard("{Enter}");
    expect(await screen.findByText("Popover content")).toBeInTheDocument();
  });

  it("lets a non-button component opt out with nativeButton={false}", async () => {
    const user = userEvent.setup();
    render(
      <Popover
        trigger={<TextLike>Open</TextLike>}
        TriggerProps={{ nativeButton: false }}
      >
        Popover content
      </Popover>,
    );

    const trigger = screen.getByRole("button", { name: "Open" });
    expect(trigger.tagName).toBe("SPAN");

    trigger.focus();
    await user.keyboard(" ");
    expect(await screen.findByText("Popover content")).toBeInTheDocument();
  });

  it("renders the trigger inside a caller's own render element", () => {
    render(
      <Popover trigger="Open" TriggerProps={{ render: <ButtonLike /> }}>
        Popover content
      </Popover>,
    );

    expect(screen.getByRole("button", { name: "Open" }).tagName).toBe("BUTTON");
  });

  it("passes the trigger state to a function trigger", async () => {
    const user = userEvent.setup();
    render(
      <Popover
        trigger={({ open }) => <TextLike>{open ? "Hide" : "Show"}</TextLike>}
      >
        Popover content
      </Popover>,
    );

    const trigger = screen.getByRole("button", { name: "Show" });
    expect(trigger.tagName).toBe("SPAN");

    trigger.focus();
    await user.keyboard("{Enter}");
    expect(await screen.findByText("Popover content")).toBeInTheDocument();
    expect(trigger).toHaveTextContent("Hide");
  });

  // ============================================
  // NO TRIGGER
  // ============================================
  // A controlled popover anchored through `PositionerProps.anchor` has no
  // trigger of its own, and nothing may stand in for one: not even an empty
  // focusable span.

  it("renders no trigger element when none is given", () => {
    const { container } = render(
      <Popover open={false} onOpenChange={() => {}}>
        Popover content
      </Popover>,
    );

    // The trigger renders inline, never in the portal, so the container is the
    // whole place to look; the popup is unmounted while closed anyway.
    expect(container.querySelector('[data-slot="popover-trigger"]')).toBeNull();
    expect(container.querySelector("[tabindex], [role]")).toBeNull();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("renders no trigger element for a conditional that came out false", () => {
    const { container } = render(
      <Popover trigger={false} open={false} onOpenChange={() => {}}>
        Popover content
      </Popover>,
    );

    expect(container.querySelector('[data-slot="popover-trigger"]')).toBeNull();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("renders no trigger element for an empty string", () => {
    const { container } = render(
      <Popover trigger="" open={false} onOpenChange={() => {}}>
        Popover content
      </Popover>,
    );

    expect(container.querySelector('[data-slot="popover-trigger"]')).toBeNull();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("opens when controlled without a trigger", () => {
    render(
      <Popover open={true} onOpenChange={() => {}}>
        Popover content
      </Popover>,
    );

    expect(screen.getByRole("dialog")).toHaveTextContent("Popover content");
    expect(document.querySelector('[data-slot="popover-trigger"]')).toBeNull();
  });

  it("opens against a PositionerProps.anchor without a trigger", () => {
    const AnchoredPopover = () => {
      const anchor = useRef<HTMLDivElement>(null);
      return (
        <>
          <div ref={anchor}>Anchor</div>
          <Popover
            open={true}
            onOpenChange={() => {}}
            PositionerProps={{ anchor }}
          >
            Popover content
          </Popover>
        </>
      );
    };
    render(<AnchoredPopover />);

    // happy-dom has no layout, so placement is not asserted: only that the
    // popup opens with nothing standing in for a trigger.
    expect(screen.getByRole("dialog")).toHaveTextContent("Popover content");
    expect(document.querySelector('[data-slot="popover-trigger"]')).toBeNull();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("renders a trigger from TriggerProps.render without a trigger prop", () => {
    render(
      <Popover TriggerProps={{ render: <button>Open popover</button> }}>
        Popover content
      </Popover>,
    );

    expect(
      screen.getByRole("button", { name: "Open popover" }),
    ).toHaveAttribute("data-slot", "popover-trigger");
  });

  // ============================================
  // KEYBOARD INTERACTION
  // ============================================

  it("opens popover with Enter key", async () => {
    const user = userEvent.setup();

    render(
      <Popover trigger={<button>Open popover</button>}>
        Popover content
      </Popover>,
    );

    screen.getByRole("button", { name: "Open popover" }).focus();
    await user.keyboard("{Enter}");

    await waitFor(() => {
      expect(screen.getByText("Popover content")).toBeInTheDocument();
    });
  });

  it("opens popover with Space key", async () => {
    const user = userEvent.setup();

    render(
      <Popover trigger={<button>Open popover</button>}>
        Popover content
      </Popover>,
    );

    screen.getByRole("button", { name: "Open popover" }).focus();
    await user.keyboard(" ");

    await waitFor(() => {
      expect(screen.getByText("Popover content")).toBeInTheDocument();
    });
  });

  it("closes popover with Escape key", async () => {
    const user = userEvent.setup();

    render(
      <Popover trigger={<button>Open popover</button>}>
        Popover content
      </Popover>,
    );

    await user.click(screen.getByRole("button", { name: "Open popover" }));
    await waitFor(() => {
      expect(screen.getByText("Popover content")).toBeInTheDocument();
    });

    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByText("Popover content")).not.toBeInTheDocument();
    });
  });

  // ============================================
  // CONTROLLED STATE
  // ============================================

  it("supports controlled open state", async () => {
    const handleOpenChange = vi.fn();

    const ControlledPopover = () => {
      const [open, setOpen] = useState(false);
      return (
        <Popover
          trigger={<button>Open popover</button>}
          open={open}
          onOpenChange={(value) => {
            setOpen(value);
            handleOpenChange(value);
          }}
        >
          Popover content
        </Popover>
      );
    };

    const user = userEvent.setup();
    render(<ControlledPopover />);

    await user.click(screen.getByRole("button", { name: "Open popover" }));

    expect(handleOpenChange).toHaveBeenCalledWith(true);
    await waitFor(() => {
      expect(screen.getByText("Popover content")).toBeInTheDocument();
    });
  });

  it("calls RootProps.onOpenChange alongside onOpenChange", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    const rootOnOpenChange = vi.fn();
    render(
      <Popover
        trigger={<button>Open popover</button>}
        onOpenChange={onOpenChange}
        RootProps={{ onOpenChange: rootOnOpenChange }}
      >
        Popover content
      </Popover>,
    );

    await user.click(screen.getByRole("button", { name: "Open popover" }));

    expect(onOpenChange).toHaveBeenCalledWith(true, expect.anything());
    expect(rootOnOpenChange).toHaveBeenCalledWith(true, expect.anything());
  });

  it("lets RootProps.onOpenChange cancel an open", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Popover
        trigger={<button>Open popover</button>}
        onOpenChange={onOpenChange}
        RootProps={{ onOpenChange: (_, details) => details.cancel() }}
      >
        Popover content
      </Popover>,
    );

    await user.click(screen.getByRole("button", { name: "Open popover" }));

    expect(onOpenChange).not.toHaveBeenCalled();
    expect(screen.queryByText("Popover content")).not.toBeInTheDocument();
  });

  it("can be opened programmatically via controlled state", () => {
    render(
      <Popover trigger={<button>Open popover</button>} open={true}>
        Popover content
      </Popover>,
    );

    expect(screen.getByText("Popover content")).toBeInTheDocument();
  });

  // ============================================
  // CONTENT
  // ============================================

  it("renders complex content in popover", async () => {
    const user = userEvent.setup();

    render(
      <Popover trigger={<button>Open popover</button>}>
        <div data-testid="complex-content">
          <h3>Popover Title</h3>
          <p>Some description text</p>
          <button>Action button</button>
        </div>
      </Popover>,
    );

    await user.click(screen.getByRole("button", { name: "Open popover" }));

    await waitFor(() => {
      expect(screen.getByTestId("complex-content")).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Action button" }),
      ).toBeInTheDocument();
    });
  });

  // ============================================
  // ACCESSIBILITY
  // ============================================

  it("trigger has aria-expanded attribute", async () => {
    const user = userEvent.setup();

    render(
      <Popover trigger={<button>Open popover</button>}>
        Popover content
      </Popover>,
    );

    const trigger = screen.getByRole("button", { name: "Open popover" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    await user.click(trigger);

    await waitFor(() => {
      expect(trigger).toHaveAttribute("aria-expanded", "true");
    });
  });

  it("trigger has aria-haspopup attribute", () => {
    render(
      <Popover trigger={<button>Open popover</button>}>
        Popover content
      </Popover>,
    );

    expect(
      screen.getByRole("button", { name: "Open popover" }),
    ).toHaveAttribute("aria-haspopup", "dialog");
  });

  // ============================================
  // SUBCOMPONENT PROPS
  // ============================================

  it("passes PositionerProps for positioning", async () => {
    const user = userEvent.setup();

    render(
      <Popover
        trigger={<button>Open popover</button>}
        PositionerProps={{ side: "bottom", sideOffset: 10 }}
      >
        Popover content
      </Popover>,
    );

    await user.click(screen.getByRole("button", { name: "Open popover" }));

    await waitFor(() => {
      expect(screen.getByText("Popover content")).toBeInTheDocument();
    });
  });

  it("keeps its default offsets when PositionerProps sets only a side", async () => {
    const user = userEvent.setup();
    render(
      <Popover
        trigger={<button>Open popover</button>}
        PositionerProps={{ side: "bottom" }}
      >
        Popover content
      </Popover>,
    );

    await user.click(screen.getByRole("button", { name: "Open popover" }));
    await screen.findByText("Popover content");

    const positioner = document.querySelector<HTMLElement>(
      '[data-slot="popover-positioner"]',
    );
    expect(positioner).toHaveAttribute("data-side", "bottom");
    // Base UI offsets the floating element by sideOffset from the trigger, and
    // happy-dom's zero-sized viewport leaves minus twice the collisionPadding.
    expect(positioner?.style.transform).toBe("translate(0px, 4px)");
    expect(positioner?.style.getPropertyValue("--available-height")).toBe(
      "-32px",
    );
  });

  it("lets an explicit sideOffset and collisionPadding win over the defaults", async () => {
    const user = userEvent.setup();
    render(
      <Popover
        trigger={<button>Open popover</button>}
        PositionerProps={{
          side: "bottom",
          sideOffset: 12,
          collisionPadding: 40,
        }}
      >
        Popover content
      </Popover>,
    );

    await user.click(screen.getByRole("button", { name: "Open popover" }));
    await screen.findByText("Popover content");

    const positioner = document.querySelector<HTMLElement>(
      '[data-slot="popover-positioner"]',
    );
    expect(positioner?.style.transform).toBe("translate(0px, 12px)");
    expect(positioner?.style.getPropertyValue("--available-height")).toBe(
      "-80px",
    );
  });

  it("keeps an explicit sideOffset of 0 rather than falling back to the default", async () => {
    const user = userEvent.setup();
    render(
      <Popover
        trigger={<button>Open popover</button>}
        PositionerProps={{ side: "bottom", sideOffset: 0 }}
      >
        Popover content
      </Popover>,
    );

    await user.click(screen.getByRole("button", { name: "Open popover" }));
    await screen.findByText("Popover content");

    const positioner = document.querySelector<HTMLElement>(
      '[data-slot="popover-positioner"]',
    );
    expect(positioner?.style.transform).toBe("translate(0px, 0px)");
  });

  it("passes PopupProps to popup element", async () => {
    const user = userEvent.setup();

    render(
      <Popover
        trigger={<button>Open popover</button>}
        PopupProps={{ className: "custom-popup" }}
      >
        Popover content
      </Popover>,
    );

    await user.click(screen.getByRole("button", { name: "Open popover" }));

    await waitFor(() => {
      expect(document.querySelector('[data-slot="popover-popup"]')).toHaveClass(
        "custom-popup",
      );
    });
  });

  it("passes TriggerProps to trigger wrapper", () => {
    render(
      <Popover
        trigger={<button>Open popover</button>}
        TriggerProps={{ className: "trigger-wrapper" }}
      >
        Popover content
      </Popover>,
    );

    expect(screen.getByRole("button", { name: "Open popover" })).toHaveClass(
      "trigger-wrapper",
    );
  });

  // ============================================
  // CLASSNAME AND STATE
  // ============================================
  // A part's `className` is a string, merged with its own module class. Its
  // state is styled through the `data-*` attributes Base UI sets.

  it("gives a string trigger the shared focus-ring class", () => {
    render(<Popover trigger="Open popover">Popover content</Popover>);

    expect(styles["popover-trigger"]).toContain("composes-trigger");
    expect(screen.getByRole("button", { name: "Open popover" })).toHaveClass(
      styles["popover-trigger"],
    );
  });

  it("merges a consumer className on the trigger with its own class", () => {
    render(
      <Popover
        trigger="Open popover"
        TriggerProps={{ className: "custom-trigger" }}
      >
        Popover content
      </Popover>,
    );

    expect(styles["popover-trigger"]).toBeTruthy();
    expect(screen.getByRole("button", { name: "Open popover" })).toHaveClass(
      styles["popover-trigger"],
      "custom-trigger",
    );
  });

  it("merges a caller's className on the trigger with its own class and marks its state", async () => {
    const user = userEvent.setup();

    render(
      <Popover
        trigger={<button>Open popover</button>}
        TriggerProps={{
          className: "caller",
        }}
      >
        Popover content
      </Popover>,
    );

    const trigger = screen.getByRole("button", { name: "Open popover" });
    expect(styles["popover-trigger"]).toBeTruthy();
    expect(trigger).toHaveClass(styles["popover-trigger"], "caller");
    expect(trigger).not.toHaveAttribute("data-popup-open");

    await user.click(trigger);

    await waitFor(() => {
      expect(trigger).toHaveClass(styles["popover-trigger"], "caller");
      expect(trigger).toHaveAttribute("data-popup-open");
    });
  });

  it("merges a caller's className on the positioner with its own class and marks its state", () => {
    render(
      <Popover
        trigger={<button>Open popover</button>}
        open={true}
        PositionerProps={{
          className: "caller",
        }}
      >
        Popover content
      </Popover>,
    );

    const positioner = document.querySelector(
      '[data-slot="popover-positioner"]',
    );
    expect(positioner).toHaveClass(styles["popover-positioner"], "caller");
    expect(positioner).toHaveAttribute("data-open");
  });

  it("merges a caller's className on the popup with its own class and marks its state", () => {
    render(
      <Popover
        trigger={<button>Open popover</button>}
        open={true}
        PopupProps={{
          className: "caller",
        }}
      >
        Popover content
      </Popover>,
    );

    const popup = document.querySelector('[data-slot="popover-popup"]');
    expect(popup).toHaveClass(styles["popover-popup"], "caller");
    expect(popup).toHaveAttribute("data-open");
  });

  // ============================================
  // SCROLLING BODY
  // ============================================
  // The popup caps at Base UI's --available-height and its body scrolls, the
  // same treatment Dialog uses (composes-popup-scroll-body). happy-dom has no
  // layout, so these check the wiring; Storybook covers the scrolling itself.

  describe("scrolling body", () => {
    const stubHeights = (scrollHeight: number, clientHeight: number) => {
      vi.spyOn(HTMLElement.prototype, "scrollHeight", "get").mockReturnValue(
        scrollHeight,
      );
      vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(
        clientHeight,
      );
    };
    const body = () =>
      document.querySelector<HTMLElement>(
        '[data-slot="popover-popup"] > [data-slot="card-inner-container"]',
      );

    afterEach(() => {
      vi.restoreAllMocks();
    });

    it("composes the shared scrolling-body treatment", () => {
      expect(styles["popover-popup"]).toContain("composes-popup-scroll-body");
    });

    // happy-dom has no layout, so the cap is read from the stylesheet; the
    // NarrowViewport story checks it on a 320px screen.
    it("caps its width at the space the positioner leaves, too", () => {
      const rule = css.match(/\.popover-popup\s*\{[^}]*\}/)?.[0];
      expect(rule).toMatch(
        /max-width:\s*min\(\s*var\(--popover-max-width\),\s*var\(--available-width\)\s*\)/,
      );
    });

    it("leaves the body free to stretch to the popup's edges", () => {
      render(
        <Popover trigger={<button>Open popover</button>} open={true}>
          Popover content
        </Popover>,
      );

      expect(body()).toHaveTextContent("Popover content");
      expect(body()).not.toHaveAttribute("data-ui-w");
    });

    it("makes a long body a tab stop", async () => {
      stubHeights(1000, 400);
      render(
        <Popover trigger={<button>Open popover</button>} open={true}>
          Long content
        </Popover>,
      );

      await waitFor(() => expect(body()).toHaveAttribute("tabindex", "0"));
    });

    it("leaves a short body out of the tab order", async () => {
      stubHeights(400, 400);
      render(
        <Popover trigger={<button>Open popover</button>} open={true}>
          Short content
        </Popover>,
      );

      await waitFor(() => expect(body()).toBeInTheDocument());
      expect(body()).not.toHaveAttribute("tabindex");
    });

    it("names a long body by the title", async () => {
      stubHeights(1000, 400);
      render(
        <Popover
          trigger={<button>Open popover</button>}
          open={true}
          title="Filters"
        >
          Long content
        </Popover>,
      );

      await waitFor(() => expect(body()).toHaveAttribute("tabindex", "0"));
      expect(screen.getByRole("region", { name: "Filters" })).toBe(body());
    });

    it("gives an untitled long body no role, since it has no name", async () => {
      stubHeights(1000, 400);
      render(
        <Popover trigger={<button>Open popover</button>} open={true}>
          Long content
        </Popover>,
      );

      await waitFor(() => expect(body()).toHaveAttribute("tabindex", "0"));
      expect(body()).not.toHaveAttribute("role");
    });

    /*
     * Content added after the body reaches its cap leaves the body's own size
     * unchanged, and happy-dom's ResizeObserver never fires, so only the
     * MutationObserver can notice it. Focus starts on the Load button, outside
     * the body: a body holding focus keeps reporting overflow on purpose, so a
     * focused body would never prove the re-measure happened.
     */
    it("re-measures when children are added later", async () => {
      stubHeights(400, 400);
      const Late = () => {
        const [items, setItems] = useState<string[]>([]);
        return (
          <>
            <button type="button" onClick={() => setItems(["a", "b", "c"])}>
              Load
            </button>
            <Popover trigger={<button>Open popover</button>} open={true}>
              <span>First</span>
              {items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </Popover>
          </>
        );
      };
      const user = userEvent.setup();
      render(<Late />);
      await waitFor(() => expect(body()).toBeInTheDocument());
      expect(body()).not.toHaveAttribute("tabindex");

      stubHeights(1000, 400);
      await user.click(screen.getByRole("button", { name: "Load" }));

      await waitFor(() => expect(body()).toHaveAttribute("tabindex", "0"));
    });
  });
});

describe("Popover top-level root props", () => {
  it("opens on mount with defaultOpen", () => {
    render(
      <Popover trigger={<button>Open popover</button>} defaultOpen>
        Popover content
      </Popover>,
    );

    expect(screen.getByText("Popover content")).toBeInTheDocument();
  });

  // A modal popover locks page scroll and blocks the page with Base UI's own
  // backdrop. happy-dom doesn't hide or disable the page behind a popover, so
  // the scroll lock is the behavior these tests can observe. Base UI applies it
  // only when a user opens the popover, so each test opens it from the trigger.
  const openFromTrigger = async (modal?: boolean) => {
    const user = userEvent.setup();
    render(
      <Popover trigger={<button>Open popover</button>} modal={modal}>
        Popover content
      </Popover>,
    );
    await user.click(screen.getByRole("button", { name: "Open popover" }));
    await screen.findByText("Popover content");
  };

  it("leaves the page scrollable by default", async () => {
    await openFromTrigger();

    expect(document.body.style.overflowY).not.toBe("hidden");
  });

  it("locks page scroll with modal", async () => {
    await openFromTrigger(true);

    await waitFor(() => {
      expect(document.body.style.overflowY).toBe("hidden");
    });
  });
});

describe("Popover RootProps precedence", () => {
  it("lets a top-level prop win over the same key in RootProps", () => {
    render(
      <Popover
        trigger={<button>Open</button>}
        defaultOpen={false}
        RootProps={{ defaultOpen: true }}
      >
        Popover content
      </Popover>,
    );
    expect(screen.queryByText("Popover content")).not.toBeInTheDocument();
  });

  it("still applies a RootProps key the top level leaves unset", () => {
    render(
      <Popover
        trigger={<button>Open</button>}
        RootProps={{ defaultOpen: true }}
      >
        Popover content
      </Popover>,
    );
    expect(screen.getByText("Popover content")).toBeInTheDocument();
  });

  // Base UI applies the scroll lock only when a user opens the popover.
  const openFromTrigger = async (
    props: Pick<React.ComponentProps<typeof Popover>, "modal" | "RootProps">,
  ) => {
    const user = userEvent.setup();
    render(
      <Popover trigger={<button>Open popover</button>} {...props}>
        Popover content
      </Popover>,
    );
    await user.click(screen.getByRole("button", { name: "Open popover" }));
    await screen.findByText("Popover content");
  };

  it("lets a top-level modal win over RootProps.modal", async () => {
    await openFromTrigger({ modal: true, RootProps: { modal: false } });
    await waitFor(() => {
      expect(document.body.style.overflowY).toBe("hidden");
    });
  });

  it("still applies RootProps.modal when the top level leaves it unset", async () => {
    await openFromTrigger({ RootProps: { modal: true } });
    await waitFor(() => {
      expect(document.body.style.overflowY).toBe("hidden");
    });
  });
});

describe("Popover slot precedence", () => {
  // Untyped on purpose: the types reject these keys, so this pins what a
  // caller without the types gets.
  const untyped = <T,>(slot: Record<string, unknown>) => slot as T;

  it("lets the top-level card slots win over the same keys in PopupProps", () => {
    render(
      <Popover
        open
        title="Filters"
        description="Top-level description"
        action="Top-level action"
        footer="Top-level footer"
        PopupProps={untyped<PopoverProps["PopupProps"]>({
          title: "Slot title",
          description: "Slot description",
          action: "Slot action",
          footer: "Slot footer",
        })}
      >
        Popover content
      </Popover>,
    );

    expect(screen.getByRole("dialog", { name: "Filters" })).toBeInTheDocument();
    expect(screen.getByText("Top-level description")).toBeInTheDocument();
    expect(screen.getByText("Top-level action")).toBeInTheDocument();
    expect(screen.getByText("Top-level footer")).toBeInTheDocument();
    for (const text of [
      "Slot title",
      "Slot description",
      "Slot action",
      "Slot footer",
    ]) {
      expect(screen.queryByText(text)).not.toBeInTheDocument();
    }
  });

  it("still applies a PopupProps key the top level leaves unset", () => {
    render(
      <Popover
        open
        PopupProps={untyped<PopoverProps["PopupProps"]>({
          title: "Slot title",
        })}
      >
        Popover content
      </Popover>,
    );

    expect(
      screen.getByRole("dialog", { name: "Slot title" }),
    ).toBeInTheDocument();
  });

  it("renders trigger, not TriggerProps.children, as the trigger's content", () => {
    render(
      <Popover
        trigger="Open popover"
        TriggerProps={untyped<PopoverProps["TriggerProps"]>({
          children: "Slot content",
        })}
      >
        Popover content
      </Popover>,
    );

    expect(
      screen.getByRole("button", { name: "Open popover" }),
    ).toBeInTheDocument();
    expect(screen.queryByText("Slot content")).not.toBeInTheDocument();
  });
});

/* Type-level only: `pnpm typecheck` fails if a directive goes unused. */
describe("Popover slot props", () => {
  it("rejects the keys Popover owns in PopupProps", () => {
    void (
      <>
        <Popover
          // @ts-expect-error -- `title` is set on Popover itself
          PopupProps={{ title: "Filters" }}
        />
        <Popover
          // @ts-expect-error -- `description` is set on Popover itself
          PopupProps={{ description: "About" }}
        />
        <Popover
          // @ts-expect-error -- `action` is set on Popover itself
          PopupProps={{ action: "Edit" }}
        />
        <Popover
          // @ts-expect-error -- `footer` is set on Popover itself
          PopupProps={{ footer: "Done" }}
        />
        <Popover
          // @ts-expect-error -- the popup's content is Popover's `children`
          PopupProps={{ children: "Body" }}
        />
      </>
    );
  });

  it("rejects the key Popover owns in TriggerProps", () => {
    void (
      <Popover
        trigger="Open"
        // @ts-expect-error -- the trigger's content is `trigger`
        TriggerProps={{ children: "Other" }}
      />
    );
  });
});

describe("Popover backdrop", () => {
  const backdrop = () =>
    document.querySelector('[data-slot="popover-backdrop"]');
  const backdropRule = (selector: string) => {
    const start = css.indexOf(`${selector} {`);
    expect(start).toBeGreaterThan(-1);
    return css.slice(start, css.indexOf("\n}", start));
  };

  it("renders no backdrop while closed", () => {
    render(<Popover trigger={<button>Open</button>}>Content</Popover>);
    expect(backdrop()).not.toBeInTheDocument();
  });

  it("dims the page by default when open", () => {
    render(
      <Popover trigger={<button>Open</button>} defaultOpen>
        Content
      </Popover>,
    );
    expect(backdrop()).toHaveClass(styles["popover-backdrop"]);
    expect(backdrop()).toHaveAttribute("data-open");
    expect(backdrop()).not.toHaveAttribute("data-modal");
  });

  it("omits the backdrop when opted out", () => {
    render(
      <Popover trigger={<button>Open</button>} defaultOpen backdrop={false}>
        Content
      </Popover>,
    );

    // The popover still opens — only the dimming is gone.
    expect(screen.getByText("Content")).toBeInTheDocument();
    expect(backdrop()).not.toBeInTheDocument();
  });

  /* A hover popover comes and goes with the pointer, so it does not dim. */
  it("draws no backdrop by default when the trigger opens on hover", () => {
    render(
      <Popover
        trigger={<button>Open</button>}
        defaultOpen
        TriggerProps={{ openOnHover: true }}
      >
        Content
      </Popover>,
    );
    expect(screen.getByText("Content")).toBeInTheDocument();
    expect(backdrop()).not.toBeInTheDocument();
  });

  it("draws a backdrop for a hover trigger when asked to", () => {
    render(
      <Popover
        trigger={<button>Open</button>}
        defaultOpen
        backdrop
        TriggerProps={{ openOnHover: true }}
      >
        Content
      </Popover>,
    );
    expect(backdrop()).toBeInTheDocument();
  });

  it("marks the backdrop of a modal popover", () => {
    render(
      <Popover trigger={<button>Open</button>} defaultOpen modal>
        Content
      </Popover>,
    );
    expect(backdrop()).toHaveAttribute("data-modal");
  });

  it("reads modal from RootProps, and lets the top-level prop win", () => {
    const { unmount } = render(
      <Popover
        trigger={<button>Open</button>}
        defaultOpen
        RootProps={{ modal: true }}
      >
        Content
      </Popover>,
    );
    expect(backdrop()).toHaveAttribute("data-modal");
    unmount();

    render(
      <Popover
        trigger={<button>Open</button>}
        defaultOpen
        modal={false}
        RootProps={{ modal: true }}
      >
        Content
      </Popover>,
    );
    expect(backdrop()).not.toHaveAttribute("data-modal");
  });

  /* `trap-focus` keeps focus in the popup but blocks nothing on the page. */
  it("does not mark a trap-focus popover as modal", () => {
    render(
      <Popover trigger={<button>Open</button>} defaultOpen modal="trap-focus">
        Content
      </Popover>,
    );
    expect(backdrop()).not.toHaveAttribute("data-modal");
  });

  it("merges a caller's className from BackdropProps with its own class", () => {
    render(
      <Popover
        trigger={<button>Open</button>}
        defaultOpen
        BackdropProps={{ className: "caller" }}
      >
        Content
      </Popover>,
    );
    expect(backdrop()).toHaveClass("caller", styles["popover-backdrop"]);
  });

  it("rejects a function className on the backdrop", () => {
    render(
      <Popover
        trigger={<button>Open</button>}
        // @ts-expect-error -- the backdrop's className is a string
        BackdropProps={{ className: () => "caller" }}
      >
        Content
      </Popover>,
    );
  });

  /*
   * The dim is paint only: with pointer events it would swallow the first
   * press outside a non-modal popover, and cover the trigger of a modal one.
   */
  it("takes no pointer events and draws the shared scrim", () => {
    const rule = backdropRule(".popover-backdrop");
    expect(rule).toContain("composes: composes-backdrop from global;");
    expect(rule).toContain("pointer-events: none;");
    // Fixed on iOS too, where the shared scrim would turn absolute.
    expect(rule).toContain("position: fixed;");
    expect(rule).toContain(
      "--backdrop-opacity: var(--popover-backdrop-opacity);",
    );
  });

  /* A popover opened by touch rarely locks scroll, so no rule may send the
     dim back to the shared scrim's absolute position. */
  it("never positions the dim absolutely", () => {
    expect(css).not.toContain("position: absolute");
  });

  it("gives a modal popover the heavier cover", () => {
    expect(backdropRule(".popover-backdrop[data-modal]")).toContain(
      "--backdrop-opacity: var(--popover-backdrop-modal-opacity);",
    );
  });
});

describe("Popover spotlight", () => {
  const CUTOUT = "--backdrop-cutout";
  const backdrop = () =>
    document.querySelector<HTMLElement>('[data-slot="popover-backdrop"]');
  const cutout = () => backdrop()?.style.getPropertyValue(CUTOUT) ?? "";

  /** Long enough for several animation frames to have run. */
  const frames = () => new Promise((resolve) => setTimeout(resolve, 60));

  /* happy-dom lays nothing out, so each target is handed its box. */
  const place = (
    element: Element,
    box: { x: number; y: number; width: number; height: number },
  ) => {
    element.getBoundingClientRect = () =>
      new DOMRect(box.x, box.y, box.width, box.height);
  };
  const Target = ({
    ref,
    ...box
  }: {
    ref?: React.Ref<HTMLDivElement>;
    x: number;
    y: number;
    width: number;
    height: number;
  }) => (
    <div
      data-tour=""
      ref={(element) => {
        if (element) place(element, box);
        if (typeof ref === "function") ref(element);
        else if (ref) ref.current = element;
      }}
    />
  );

  it("cuts no hole without a spotlight", () => {
    render(
      <Popover trigger={<button>Open</button>} defaultOpen>
        Content
      </Popover>,
    );
    expect(cutout()).toBe("");
  });

  it("cuts a hole over a ref's element", async () => {
    const Tour = () => {
      const target = useRef<HTMLDivElement>(null);
      return (
        <>
          <Target ref={target} x={10} y={20} width={100} height={50} />
          <Popover
            trigger={<button>Open</button>}
            defaultOpen
            spotlight={target}
          >
            Content
          </Popover>
        </>
      );
    };
    render(<Tour />);

    await waitFor(() => {
      expect(cutout()).toContain("M10 20H110");
    });
    expect(cutout()).toMatch(/^path\(evenodd, "/);
  });

  it("cuts a hole over every match of a selector", async () => {
    render(
      <>
        <Target x={0} y={0} width={10} height={10} />
        <Target x={50} y={50} width={10} height={10} />
        <Popover
          trigger={<button>Open</button>}
          defaultOpen
          spotlight="[data-tour]"
        >
          Content
        </Popover>
      </>,
    );

    await waitFor(() => {
      expect(cutout()).toContain("M0 0H10");
    });
    expect(cutout()).toContain("M50 50H60");
  });

  it("follows a target that moves", async () => {
    const box = { x: 0, y: 0, width: 10, height: 10 };
    const target = document.createElement("div");
    target.getBoundingClientRect = () =>
      new DOMRect(box.x, box.y, box.width, box.height);
    document.body.append(target);

    render(
      <Popover trigger={<button>Open</button>} defaultOpen spotlight={target}>
        Content
      </Popover>,
    );
    await waitFor(() => {
      expect(cutout()).toContain("M0 0H10");
    });

    box.y = 200;
    await waitFor(() => {
      expect(cutout()).toContain("M0 200H10");
    });
    target.remove();
  });

  it("picks up a target that mounts after the popover opens", async () => {
    render(
      <Popover
        trigger={<button>Open</button>}
        defaultOpen
        spotlight="[data-late]"
      >
        Content
      </Popover>,
    );
    await waitFor(() => {
      expect(backdrop()).toBeInTheDocument();
    });
    expect(cutout()).toBe("");

    const late = document.createElement("div");
    late.setAttribute("data-late", "");
    place(late, { x: 5, y: 5, width: 10, height: 10 });
    document.body.append(late);

    await waitFor(() => {
      expect(cutout()).toContain("M5 5H15");
    });
    late.remove();
  });

  /* A tour moves one open popover's spotlight from step to step. */
  it("moves the hole when the spotlight changes target", async () => {
    const first = document.createElement("div");
    const second = document.createElement("div");
    place(first, { x: 0, y: 0, width: 10, height: 10 });
    place(second, { x: 300, y: 0, width: 10, height: 10 });
    document.body.append(first, second);
    const popover = (spotlight: Element) => (
      <Popover
        trigger={<button>Open</button>}
        defaultOpen
        spotlight={spotlight}
      >
        Content
      </Popover>
    );

    const { rerender } = render(popover(first));
    await waitFor(() => {
      expect(cutout()).toContain("M0 0H10");
    });

    rerender(popover(second));
    await waitFor(() => {
      expect(cutout()).toContain("M300 0H310");
    });
    expect(cutout()).not.toContain("M0 0H10");
    first.remove();
    second.remove();
  });

  /* The path is in the backdrop's own coordinates, which are the screen's
     only while the backdrop starts at the screen's corner. */
  it("places the hole relative to the backdrop's own box", async () => {
    const target = document.createElement("div");
    place(target, { x: 100, y: 100, width: 10, height: 10 });
    document.body.append(target);

    render(
      <Popover trigger={<button>Open</button>} defaultOpen spotlight={target}>
        Content
      </Popover>,
    );
    await waitFor(() => {
      expect(cutout()).toContain("M100 100H110");
    });

    place(backdrop()!, { x: 40, y: 30, width: 800, height: 600 });
    await waitFor(() => {
      expect(cutout()).toContain("M60 70H70");
    });
    target.remove();
  });

  it("writes the path only when it changes", async () => {
    const target = document.createElement("div");
    place(target, { x: 0, y: 0, width: 10, height: 10 });
    document.body.append(target);

    render(
      <Popover trigger={<button>Open</button>} defaultOpen spotlight={target}>
        Content
      </Popover>,
    );
    await waitFor(() => {
      expect(cutout()).not.toBe("");
    });

    const write = vi.spyOn(backdrop()!.style, "setProperty");
    await frames();
    expect(write).not.toHaveBeenCalled();
    target.remove();
  });

  /* Without a spotlight an open popover must not measure every frame. */
  it.each([
    ["no spotlight", undefined],
    ["an empty list", []],
  ])("runs no measuring loop with %s", async (_name, spotlight) => {
    render(
      <Popover
        trigger={<button>Open</button>}
        defaultOpen
        spotlight={spotlight}
      >
        Content
      </Popover>,
    );
    await waitFor(() => {
      expect(backdrop()).toBeInTheDocument();
    });

    const measured = vi.spyOn(backdrop()!, "getBoundingClientRect");
    await frames();
    expect(measured).not.toHaveBeenCalled();
  });

  /* A kept-mounted portal leaves the backdrop in the page, `hidden`, while the
     popover is closed. */
  it("measures a kept-mounted popover only while it is open", async () => {
    const target = document.createElement("div");
    const measured = vi.fn(() => new DOMRect(0, 0, 10, 10));
    target.getBoundingClientRect = measured;
    document.body.append(target);
    const popover = (open: boolean) => (
      <Popover
        trigger={<button>Open</button>}
        open={open}
        spotlight={target}
        PortalProps={{ keepMounted: true }}
      >
        Content
      </Popover>
    );

    const { rerender } = render(popover(false));
    await waitFor(() => {
      expect(backdrop()).toHaveAttribute("hidden");
    });
    await frames();
    expect(measured).not.toHaveBeenCalled();

    rerender(popover(true));
    await waitFor(() => {
      expect(cutout()).toContain("M0 0H10");
    });

    rerender(popover(false));
    await waitFor(() => {
      expect(backdrop()).toHaveAttribute("hidden");
    });
    await frames();
    const calls = measured.mock.calls.length;
    await frames();
    expect(measured.mock.calls.length).toBe(calls);
    target.remove();
  });

  it("drops the hole when the spotlight is taken away", async () => {
    const target = document.createElement("div");
    place(target, { x: 0, y: 0, width: 10, height: 10 });
    document.body.append(target);
    const popover = (spotlight?: Element) => (
      <Popover
        trigger={<button>Open</button>}
        defaultOpen
        spotlight={spotlight}
      >
        Content
      </Popover>
    );

    const { rerender } = render(popover(target));
    await waitFor(() => {
      expect(cutout()).not.toBe("");
    });

    rerender(popover());
    await waitFor(() => {
      expect(cutout()).toBe("");
    });
    target.remove();
  });

  it("stops measuring once the popover closes", async () => {
    const target = document.createElement("div");
    const measured = vi.fn(() => new DOMRect(0, 0, 10, 10));
    target.getBoundingClientRect = measured;
    document.body.append(target);
    const popover = (open: boolean) => (
      <Popover trigger={<button>Open</button>} open={open} spotlight={target}>
        Content
      </Popover>
    );

    const { rerender } = render(popover(true));
    await waitFor(() => {
      expect(cutout()).not.toBe("");
    });

    rerender(popover(false));
    await waitFor(() => {
      expect(backdrop()).not.toBeInTheDocument();
    });
    const calls = measured.mock.calls.length;
    await frames();
    expect(measured.mock.calls.length).toBe(calls);
    target.remove();
  });

  it("still hands the backdrop to a caller's ref", async () => {
    const target = document.createElement("div");
    place(target, { x: 0, y: 0, width: 10, height: 10 });
    document.body.append(target);
    const ref = { current: null as HTMLDivElement | null };

    render(
      <Popover
        trigger={<button>Open</button>}
        defaultOpen
        spotlight={target}
        BackdropProps={{ ref }}
      >
        Content
      </Popover>,
    );

    await waitFor(() => {
      expect(cutout()).not.toBe("");
    });
    expect(ref.current).toBe(backdrop());
    target.remove();
  });

  it("does nothing without a backdrop", () => {
    render(
      <Popover
        trigger={<button>Open</button>}
        defaultOpen
        backdrop={false}
        spotlight="[data-tour]"
      >
        Content
      </Popover>,
    );
    expect(screen.getByText("Content")).toBeInTheDocument();
    expect(backdrop()).not.toBeInTheDocument();
  });

  it("rejects spotlight through BackdropProps", () => {
    render(
      <Popover
        trigger={<button>Open</button>}
        // @ts-expect-error -- `spotlight` is set on Popover itself
        BackdropProps={{ spotlight: "[data-tour]" }}
      >
        Content
      </Popover>,
    );
  });

  it("applies the cutout as the backdrop's clip-path", () => {
    expect(css).toContain("clip-path: var(--backdrop-cutout, none);");
  });
});
