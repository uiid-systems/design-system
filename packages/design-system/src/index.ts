import "./globals.css";

export * from "@uiid/ai";
export * from "@uiid/buttons";
export * from "@uiid/cards";
export * from "@uiid/code";
export * from "@uiid/forms";
/* Icons are deliberately absent from this barrel. Re-exporting them here put
   lucide's whole icon set into the module graph of anyone importing a single
   component from this package. They are served from `@uiid/design-system/icons`
   (barrel) and `@uiid/design-system/icons/<icon>` (one module per icon). */
export * from "@uiid/indicators";
export * from "@uiid/interactive";
export * from "@uiid/layout";
export * from "@uiid/lists";
export * from "@uiid/markdown";
export * from "@uiid/navigation";
export * from "@uiid/overlays";
export * from "@uiid/tables";
/* The palette is the one token export that is TS rather than CSS: the hue union
   and the `.palette-<hue>` class map components apply to carry a hue. */
export * from "@uiid/tokens";
export * from "@uiid/typography";
/* Utils are absent too: the helpers an app writes itself are served by name
   from `@uiid/design-system/utils`, and the rest is internal plumbing. */
