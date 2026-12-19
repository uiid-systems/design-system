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
    /** Ref to the rendered element, whatever `render` makes it */
    ref?: React.Ref<HTMLElement>;
    /** Replace the rendered element, e.g. `render={<section />}` */
    render?: RenderProp;
    /** Inline styles merged onto the element */
    style?: React.CSSProperties;
    /** Class names merged onto the element */
    className?: string;
  } & StyleProps &
  ToggleProps;
