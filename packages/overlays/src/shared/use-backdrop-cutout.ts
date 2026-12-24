"use client";

import { useCallback, useLayoutEffect, useRef } from "react";

import {
  cutoutClipPath,
  cutoutCorners,
  resolveCutoutTargets,
  type BackdropCutoutTargets,
  type CutoutBox,
} from "./backdrop-cutout";

/** The custom property a backdrop's CSS reads its `clip-path` from. */
export const BACKDROP_CUTOUT_VAR = "--backdrop-cutout";

const measure = (target: Element, origin: DOMRect): CutoutBox => {
  const rect = target.getBoundingClientRect();
  const style = getComputedStyle(target);

  return {
    x: rect.left - origin.left,
    y: rect.top - origin.top,
    width: rect.width,
    height: rect.height,
    corners: cutoutCorners(
      [
        style.borderTopLeftRadius,
        style.borderTopRightRadius,
        style.borderBottomRightRadius,
        style.borderBottomLeftRadius,
      ],
      rect.width,
      rect.height,
    ),
  };
};

const hasTargets = (targets: BackdropCutoutTargets) =>
  Array.isArray(targets) ? targets.length > 0 : Boolean(targets);

/**
 * A ref for a backdrop that leaves `targets` undimmed, or `null` when there
 * are none, so a backdrop with nothing to spotlight measures nothing. While
 * the backdrop is shown it cuts a hole over each target, shaped to the
 * target's own corners, by writing a `clip-path` to `--backdrop-cutout` on the
 * backdrop. The backdrop's CSS applies it:
 * `clip-path: var(--backdrop-cutout, none)`.
 *
 * A hole is cut out of the dim rather than the target being lifted above it,
 * since a z-index cannot lift an element out of a stacking context that sits
 * below the backdrop, such as a sticky header.
 *
 * The targets are measured once per frame, and the property is written only
 * when the path changes. A target can move for reasons no event reports, such
 * as content loading above it or an ancestor animating, and one read of a few
 * boxes per frame, for as long as a backdrop is up, costs less than missing
 * one. A selector is matched each frame too, so a target that mounts later is
 * picked up.
 *
 * Measuring stops while the backdrop is `hidden`, which is how Base UI leaves
 * the backdrop of a closed popup whose portal is kept mounted, and starts
 * again when it is shown.
 *
 * The ref is a callback ref, since the backdrop mounts with the portal, not
 * with the component that calls this.
 */
export const useBackdropCutout = (targets: BackdropCutoutTargets) => {
  const latest = useRef(targets);
  useLayoutEffect(() => {
    latest.current = targets;
  });

  const ref = useCallback((backdrop: HTMLElement | null) => {
    if (!backdrop) return;

    let frame = 0;
    let applied: string | undefined;

    const update = () => {
      const origin = backdrop.getBoundingClientRect();
      const path = cutoutClipPath(
        resolveCutoutTargets(latest.current).map((target) =>
          measure(target, origin),
        ),
      );

      if (path !== applied) {
        applied = path;
        if (path) backdrop.style.setProperty(BACKDROP_CUTOUT_VAR, path);
        else backdrop.style.removeProperty(BACKDROP_CUTOUT_VAR);
      }

      frame = requestAnimationFrame(update);
    };

    /* Runs the loop while the backdrop is shown, and only then. */
    const sync = () => {
      cancelAnimationFrame(frame);
      if (!backdrop.hidden) update();
    };
    const shown = new MutationObserver(sync);
    shown.observe(backdrop, { attributes: true, attributeFilter: ["hidden"] });
    sync();

    return () => {
      shown.disconnect();
      cancelAnimationFrame(frame);
      backdrop.style.removeProperty(BACKDROP_CUTOUT_VAR);
    };
  }, []);

  return hasTargets(targets) ? ref : null;
};
