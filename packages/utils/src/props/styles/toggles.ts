import { keysOf } from "../utils";

export type ToggleProp = {
  /** Appended to `[data-ui-{key}]`, e.g. `" > *"` to style the children. */
  selector?: string;
  declarations: readonly string[];
};

export const toggleProps = {
  /** A child that names its own `flex` keeps it; `evenly` fills in the rest. */
  evenly: {
    selector: " > :not([data-ui-flex])",
    declarations: [
      "flex: 1",
      "flex-basis: auto",
      "width: -webkit-fill-available",
      "width: 100%",
    ],
  },
  wrap: {
    declarations: ["flex-wrap: wrap"],
  },
  /** The zero minimums let a scrolling descendant scroll instead of stretching the page. */
  grow: {
    declarations: ["flex: 1", "min-width: 0", "min-height: 0"],
  },
  rounded: {
    declarations: ["border-radius: var(--globals-border-radius)"],
  },
} satisfies Record<keyof ToggleProps, ToggleProp>;

export const togglePropKeys = keysOf(toggleProps);

export type ToggleProps = {
  /** Distribute children evenly along the main axis */
  evenly?: boolean;
  /** Let children wrap onto new lines instead of shrinking */
  wrap?: boolean;
  /** Take the flex parent's leftover space, shrinking below its content if needed */
  grow?: boolean;
  /** Round the corners to the global border radius */
  rounded?: boolean;
};
