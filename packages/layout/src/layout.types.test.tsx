import { render } from "@testing-library/react";
import {
  createRef,
  type ComponentProps,
  type Ref,
  type RefObject,
} from "react";
import { describe, expect, expectTypeOf, it } from "vitest";

import { Box } from "./box/box";
import type { BoxProps } from "./box/box.types";
import { Group } from "./group/group";
import type { GroupProps } from "./group/group.types";
import { Stack } from "./stack/stack";
import type { StackProps } from "./stack/stack.types";

/* The type-level assertions here are no-ops in Vitest. tsc is what fails when a
   ref type narrows: `pnpm typecheck` covers this file on every PR. The package
   build leaves tests out, so it does not. */
type ElementRef<T extends Element> = {
  object: RefObject<T | null>;
  callback: (element: T | null) => void;
  /** Both of the above, and null, as `ComponentProps` types it. */
  either: Ref<T>;
};

type AnyForm<T extends Element> = ElementRef<T>[keyof ElementRef<T>];

describe("layout component refs", () => {
  it("accepts a ref to a div", () => {
    expectTypeOf<AnyForm<HTMLDivElement>>().toExtend<BoxProps["ref"]>();
    expectTypeOf<AnyForm<HTMLDivElement>>().toExtend<StackProps["ref"]>();
    expectTypeOf<AnyForm<HTMLDivElement>>().toExtend<GroupProps["ref"]>();
  });

  it("accepts a ref to an HTMLElement", () => {
    expectTypeOf<AnyForm<HTMLElement>>().toExtend<BoxProps["ref"]>();
    expectTypeOf<AnyForm<HTMLElement>>().toExtend<StackProps["ref"]>();
    expectTypeOf<AnyForm<HTMLElement>>().toExtend<GroupProps["ref"]>();
  });

  it("accepts a ref to a more specific element", () => {
    expectTypeOf<AnyForm<HTMLButtonElement>>().toExtend<BoxProps["ref"]>();
    expectTypeOf<AnyForm<HTMLButtonElement>>().toExtend<StackProps["ref"]>();
    expectTypeOf<AnyForm<HTMLButtonElement>>().toExtend<GroupProps["ref"]>();
  });

  it("rejects a ref to something that is not an element", () => {
    const ref = createRef<number>();
    const elements = [
      // @ts-expect-error: a number is not an element
      <Box key="box" ref={ref} />,
      // @ts-expect-error: a number is not an element
      <Stack key="stack" ref={ref} />,
      // @ts-expect-error: a number is not an element
      <Group key="group" ref={ref} />,
    ];
    expect(elements).toHaveLength(3);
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
