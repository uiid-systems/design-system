import { render, screen } from "@testing-library/react";
import {
  createRef,
  type ComponentProps,
  type Dispatch,
  type Ref,
  type RefObject,
  type SetStateAction,
} from "react";
import { describe, expect, expectTypeOf, it } from "vitest";

import { Box } from "./box/box";
import type { BoxProps } from "./box/box.types";
import { Group } from "./group/group";
import type { GroupProps } from "./group/group.types";
import { Stack } from "./stack/stack";
import type { StackProps } from "./stack/stack.types";

/* What matters here is that the file compiles. Vitest does not check types, so
   tsc is what fails when the ref type narrows: `pnpm typecheck` covers this file
   on every PR. The package build leaves tests out, so it does not. */

/** Every form a ref to a `T` is written in. */
type RefForms<T extends Element> =
  | RefObject<T | null>
  | ((element: T | null) => void)
  | Dispatch<SetStateAction<T | null>>
  | Ref<T>;

describe("layout component refs", () => {
  it("accepts every form of ref to a div", () => {
    expectTypeOf<RefForms<HTMLDivElement>>().toExtend<BoxProps["ref"]>();
    expectTypeOf<RefForms<HTMLDivElement>>().toExtend<StackProps["ref"]>();
    expectTypeOf<RefForms<HTMLDivElement>>().toExtend<GroupProps["ref"]>();
  });

  it("accepts every form of ref to an HTMLElement", () => {
    expectTypeOf<RefForms<HTMLElement>>().toExtend<BoxProps["ref"]>();
    expectTypeOf<RefForms<HTMLElement>>().toExtend<StackProps["ref"]>();
    expectTypeOf<RefForms<HTMLElement>>().toExtend<GroupProps["ref"]>();
  });

  it("accepts every form of ref to a more specific element", () => {
    expectTypeOf<RefForms<HTMLButtonElement>>().toExtend<BoxProps["ref"]>();
    expectTypeOf<RefForms<HTMLButtonElement>>().toExtend<StackProps["ref"]>();
    expectTypeOf<RefForms<HTMLButtonElement>>().toExtend<GroupProps["ref"]>();
  });

  it("rejects something that is not a ref", () => {
    expectTypeOf<string>().not.toExtend<BoxProps["ref"]>();
    expectTypeOf<string>().not.toExtend<StackProps["ref"]>();
    expectTypeOf<string>().not.toExtend<GroupProps["ref"]>();
  });

  it("lets an unannotated callback store the element in a div ref", () => {
    const box = createRef<HTMLDivElement>();
    const stack = createRef<HTMLDivElement>();
    const group = createRef<HTMLDivElement>();
    const { unmount } = render(
      <>
        <Box
          data-testid="box"
          ref={(element) => {
            box.current = element;
          }}
        />
        <Stack
          data-testid="stack"
          ref={(element) => {
            stack.current = element;
          }}
        />
        <Group
          data-testid="group"
          ref={(element) => {
            group.current = element;
          }}
        />
      </>,
    );
    expect(box.current).toBe(screen.getByTestId("box"));
    expect(stack.current).toBe(screen.getByTestId("stack"));
    expect(group.current).toBe(screen.getByTestId("group"));
    unmount();
    expect(box.current).toBeNull();
  });

  it("can be forwarded to a div, alone or with the other props", () => {
    const BoxRef = ({ ref }: BoxProps) => <div ref={ref} />;
    const StackRef = ({ ref }: StackProps) => <div ref={ref} />;
    const GroupRef = ({ ref }: GroupProps) => <div ref={ref} />;
    const BoxSpread = (props: BoxProps) => <div {...props} />;
    const StackSpread = (props: StackProps) => <div {...props} />;
    const GroupSpread = (props: GroupProps) => <div {...props} />;

    for (const Forwards of [
      BoxRef,
      StackRef,
      GroupRef,
      BoxSpread,
      StackSpread,
      GroupSpread,
    ]) {
      const ref = createRef<HTMLDivElement>();
      render(<Forwards ref={ref} />);
      expect(ref.current?.tagName).toBe("DIV");
    }
  });

  it("hands an HTMLElement ref the element `render` names", () => {
    const box = createRef<HTMLElement>();
    const stack = createRef<HTMLElement>();
    const group = createRef<HTMLElement>();
    render(
      <>
        <Box render={<nav />} ref={box} />
        <Stack render={<nav />} ref={stack} />
        <Group render={<nav />} ref={group} />
      </>,
    );
    expect(box.current?.tagName).toBe("NAV");
    expect(stack.current?.tagName).toBe("NAV");
    expect(group.current?.tagName).toBe("NAV");
  });

  it("takes the spread props of the element `render` names, ref included", () => {
    const Asides = (props: ComponentProps<"aside">) => (
      <>
        <Box render={<aside />} {...props} />
        <Stack render={<aside />} {...props} />
        <Group render={<aside />} {...props} />
      </>
    );
    const seen: (string | undefined)[] = [];
    render(
      <Asides
        ref={(element) => {
          if (element) seen.push(element.tagName);
        }}
      />,
    );
    expect(seen).toEqual(["ASIDE", "ASIDE", "ASIDE"]);
  });
});
