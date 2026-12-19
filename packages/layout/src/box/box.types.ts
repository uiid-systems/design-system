import type {
  BorderProps,
  DomAttributes,
  LayoutProps,
  SpacingProps,
  SizingProps,
  RenderProp,
  ToggleProps,
} from "@uiid/utils";

type StyleProps = BorderProps & LayoutProps & SpacingProps & SizingProps;

export type BoxProps = React.HTMLAttributes<HTMLElement> &
  DomAttributes & {
    /** Ref to the rendered element. An unannotated callback gets it as `any`. */
    // oxlint-disable-next-line typescript/no-explicit-any -- `render` picks the element, so no one type fits
    ref?: React.Ref<any>;
    /** Replace the rendered element, e.g. `render={<section />}` */
    render?: RenderProp;
    /** Inline styles merged onto the element */
    style?: React.CSSProperties;
    /** Class names merged onto the element */
    className?: string;
  } & StyleProps &
  ToggleProps;
