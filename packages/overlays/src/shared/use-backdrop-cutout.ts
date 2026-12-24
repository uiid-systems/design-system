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

/**
 * A ref for a backdrop that leaves `targets` undimmed. While the backdrop is
 * mounted it cuts a hole over each target, shaped to the target's own corners,
 * by writing a `clip-path` to `--backdrop-cutout` on the backdrop. The
 * backdrop's CSS applies it: `clip-path: var(--backdrop-cutout, none)`.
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
 * The ref is a callback ref, since the backdrop mounts with the portal, not
 * with the component that calls this.
 */
export const useBackdropCutout = (targets: BackdropCutoutTargets) => {
  const latest = useRef(targets);
  useLayoutEffect(() => {
    latest.current = targets;
  });

  return useCallback((backdrop: HTMLElement | null) => {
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
    update();

    return () => {
      cancelAnimationFrame(frame);
      backdrop.style.removeProperty(BACKDROP_CUTOUT_VAR);
    };
  }, []);
};
