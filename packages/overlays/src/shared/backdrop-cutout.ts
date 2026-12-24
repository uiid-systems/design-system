/**
 * One thing a backdrop leaves undimmed: an element, a ref to one, or a CSS
 * selector, which takes every element it matches. An empty value is skipped,
 * so a ref that has not attached yet is fine to pass.
 */
export type BackdropCutoutTarget =
  | Element
  | React.RefObject<Element | null>
  | string
  | null
  | undefined;

export type BackdropCutoutTargets =
  | BackdropCutoutTarget
  | readonly BackdropCutoutTarget[];

/** A corner's horizontal and vertical radius, in px. */
type Corner = readonly [rx: number, ry: number];

export type CutoutBox = {
  x: number;
  y: number;
  width: number;
  height: number;
  /** Top-left, top-right, bottom-right, bottom-left. */
  corners?: readonly [Corner, Corner, Corner, Corner];
};

/** Far past any screen, so the dim's own size never has to be measured. */
const EDGE = 99999;
const OUTER = `M-${EDGE} -${EDGE}H${EDGE}V${EDGE}H-${EDGE}Z`;
const SQUARE: Corner = [0, 0];

const round = (value: number) => Math.round(value * 100) / 100;

/** The elements `targets` names, in order and without repeats. */
export const resolveCutoutTargets = (
  targets: BackdropCutoutTargets,
): Element[] => {
  const list = Array.isArray(targets)
    ? (targets as readonly BackdropCutoutTarget[])
    : [targets as BackdropCutoutTarget];
  const elements = new Set<Element>();

  for (const target of list) {
    if (!target) continue;
    if (typeof target === "string") {
      for (const match of document.querySelectorAll(target)) {
        elements.add(match);
      }
    } else if ("current" in target) {
      if (target.current) elements.add(target.current);
    } else {
      elements.add(target);
    }
  }

  return [...elements];
};

/**
 * One computed corner radius ("8px", "50%" or "8px 4px") as px. A percentage
 * is of the box's width for the horizontal radius and its height for the
 * vertical one.
 */
const parseCorner = (value: string, width: number, height: number): Corner => {
  const [first = "0", second = first] = value.trim().split(/\s+/);
  const toPx = (part: string, size: number) => {
    const number = Number.parseFloat(part);
    if (!Number.isFinite(number) || number <= 0) return 0;
    return part.endsWith("%") ? (number / 100) * size : number;
  };
  return [toPx(first, width), toPx(second, height)];
};

/**
 * The four corner radii the browser paints for a box, from its computed
 * `border-*-radius` values. Radii that would overlap are scaled down together,
 * as CSS does, so a pill's `9999px` becomes half its height.
 */
export const cutoutCorners = (
  radii: readonly [string, string, string, string],
  width: number,
  height: number,
): NonNullable<CutoutBox["corners"]> => {
  const [tl, tr, br, bl] = radii.map((radius) =>
    parseCorner(radius, width, height),
  ) as [Corner, Corner, Corner, Corner];

  const scale = Math.min(
    1,
    ...[
      [width, tl[0] + tr[0]],
      [width, bl[0] + br[0]],
      [height, tl[1] + bl[1]],
      [height, tr[1] + br[1]],
    ].map(([side = 0, sum = 0]) => (sum > 0 ? side / sum : 1)),
  );

  const scaled = ([rx, ry]: Corner): Corner => [rx * scale, ry * scale];
  return [scaled(tl), scaled(tr), scaled(br), scaled(bl)];
};

const contains = (outer: CutoutBox, inner: CutoutBox) =>
  inner.x >= outer.x &&
  inner.y >= outer.y &&
  inner.x + inner.width <= outer.x + outer.width &&
  inner.y + inner.height <= outer.y + outer.height;

const boxPath = ({ x, y, width, height, corners }: CutoutBox) => {
  const [tl, tr, br, bl] = corners ?? [SQUARE, SQUARE, SQUARE, SQUARE];
  const right = x + width;
  const bottom = y + height;
  const arc = ([rx, ry]: Corner, toX: number, toY: number) =>
    rx > 0 && ry > 0
      ? `A${round(rx)} ${round(ry)} 0 0 1 ${round(toX)} ${round(toY)}`
      : `L${round(toX)} ${round(toY)}`;

  return [
    `M${round(x + tl[0])} ${round(y)}`,
    `H${round(right - tr[0])}`,
    arc(tr, right, y + tr[1]),
    `V${round(bottom - br[1])}`,
    arc(br, right - br[0], bottom),
    `H${round(x + bl[0])}`,
    arc(bl, x, bottom - bl[1]),
    `V${round(y + tl[1])}`,
    arc(tl, x + tl[0], y),
    "Z",
  ].join("");
};

/**
 * A `clip-path` that paints everything but `boxes`, whose coordinates are
 * relative to the clipped element. `undefined` when there is nothing to cut,
 * so the caller can drop the clip altogether.
 *
 * The holes use the even-odd rule, under which two holes that overlap would
 * dim the part they share. A box inside another is dropped, which covers an
 * element and its own descendant; two boxes that only partly overlap still
 * dim their overlap.
 */
export const cutoutClipPath = (
  boxes: readonly CutoutBox[],
): string | undefined => {
  const visible = boxes.filter((box) => box.width > 0 && box.height > 0);
  const holes = visible.filter(
    (box, index) =>
      !visible.some(
        (other, otherIndex) =>
          otherIndex !== index &&
          contains(other, box) &&
          // Two boxes that match exactly contain each other: keep the first.
          !(contains(box, other) && index < otherIndex),
      ),
  );
  if (holes.length === 0) return undefined;

  return `path(evenodd, "${OUTER}${holes.map(boxPath).join("")}")`;
};
