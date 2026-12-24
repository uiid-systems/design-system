import {
  createResolveNav,
  type NavId,
  type NavTree,
  type ResolvedNavKeysOf,
  type ResolvedNavTree,
} from "./navigation/model";

/** Keys that page gates and external links can read. The docs have none. */
export type AppNavKeys = { condition: never; value: never };

/** Every route is relative to this. The app serves from the root. */
export const BASE_PATH = "";

/**
 * Every page the docs app names, in order: the one tree the sidebar, the
 * breadcrumbs and the pager read. To add a page, add a line here and create
 * its route in `app/`. A group's icon is in
 * `components/sidebar/sidebar.icons.ts`.
 *
 * The model is imported by its path, not through `@/`, so `nav.test.ts` runs
 * without the app's alias.
 */
export const APP_NAV = [
  {
    id: "workspace",
    label: "Components",
    children: [
      { type: "page", id: "home", label: "Home", route: "/" },
      {
        type: "page",
        id: "changelog",
        label: "Changelog",
        route: "/changelog",
      },
      {
        type: "group",
        id: "layout",
        label: "Layout",
        children: [
          {
            type: "page",
            id: "layout-box",
            label: "Box",
            route: "/layout/box",
          },
          {
            type: "page",
            id: "layout-conditional-render",
            label: "Conditional Render",
            route: "/layout/conditional-render",
          },
          {
            type: "page",
            id: "layout-group",
            label: "Group",
            route: "/layout/group",
          },
          {
            type: "page",
            id: "layout-layer",
            label: "Layer",
            route: "/layout/layer",
          },
          {
            type: "page",
            id: "layout-separator",
            label: "Separator",
            route: "/layout/separator",
          },
          {
            type: "page",
            id: "layout-stack",
            label: "Stack",
            route: "/layout/stack",
          },
          {
            type: "page",
            id: "layout-switch-render",
            label: "Switch Render",
            route: "/layout/switch-render",
          },
        ],
      },
      {
        type: "group",
        id: "typography",
        label: "Typography",
        children: [
          {
            type: "page",
            id: "typography-number",
            label: "Number",
            route: "/typography/number",
          },
          {
            type: "page",
            id: "typography-prose",
            label: "Prose",
            route: "/typography/prose",
          },
          {
            type: "page",
            id: "typography-reveal",
            label: "Reveal",
            route: "/typography/reveal",
          },
          {
            type: "page",
            id: "typography-shimmer",
            label: "Shimmer",
            route: "/typography/shimmer",
          },
          {
            type: "page",
            id: "typography-text",
            label: "Text",
            route: "/typography/text",
          },
        ],
      },
      {
        type: "group",
        id: "markdown",
        label: "Markdown",
        children: [
          {
            type: "page",
            id: "markdown-markdown",
            label: "Markdown",
            route: "/markdown/markdown",
          },
        ],
      },
      {
        type: "group",
        id: "buttons",
        label: "Buttons",
        children: [
          {
            type: "page",
            id: "buttons-button",
            label: "Button",
            route: "/buttons/button",
          },
          {
            type: "page",
            id: "buttons-toggle-button",
            label: "Toggle Button",
            route: "/buttons/toggle-button",
          },
        ],
      },
      {
        type: "group",
        id: "lists",
        label: "Lists",
        children: [
          {
            type: "page",
            id: "lists-list",
            label: "List",
            route: "/lists/list",
          },
        ],
      },
      {
        type: "group",
        id: "cards",
        label: "Cards",
        children: [
          {
            type: "page",
            id: "cards-card",
            label: "Card",
            route: "/cards/card",
          },
          {
            type: "page",
            id: "cards-collapsible-card",
            label: "Collapsible Card",
            route: "/cards/collapsible-card",
          },
        ],
      },
      {
        type: "group",
        id: "indicators",
        label: "Indicators",
        children: [
          {
            type: "page",
            id: "indicators-progress",
            label: "Progress",
            route: "/indicators/progress",
          },
        ],
      },
      {
        type: "group",
        id: "overlays",
        label: "Overlays",
        children: [
          {
            type: "page",
            id: "overlays-dialog",
            label: "Dialog",
            route: "/overlays/dialog",
          },
          {
            type: "page",
            id: "overlays-drawer",
            label: "Drawer",
            route: "/overlays/drawer",
          },
          {
            type: "page",
            id: "overlays-popover",
            label: "Popover",
            route: "/overlays/popover",
          },
          {
            type: "page",
            id: "overlays-toast",
            label: "Toast",
            route: "/overlays/toast",
          },
          {
            type: "page",
            id: "overlays-tooltip",
            label: "Tooltip",
            route: "/overlays/tooltip",
          },
        ],
      },
      {
        type: "group",
        id: "forms",
        label: "Forms",
        children: [
          {
            type: "page",
            id: "forms-autocomplete",
            label: "Autocomplete",
            route: "/forms/autocomplete",
          },
          {
            type: "page",
            id: "forms-checkbox",
            label: "Checkbox",
            route: "/forms/checkbox",
          },
          {
            type: "page",
            id: "forms-checkbox-group",
            label: "Checkbox Group",
            route: "/forms/checkbox-group",
          },
          {
            type: "page",
            id: "forms-combobox",
            label: "Combobox",
            route: "/forms/combobox",
          },
          {
            type: "page",
            id: "forms-field",
            label: "Field",
            route: "/forms/field",
          },
          {
            type: "page",
            id: "forms-form",
            label: "Form",
            route: "/forms/form",
          },
          {
            type: "page",
            id: "forms-input",
            label: "Input",
            route: "/forms/input",
          },
          {
            type: "page",
            id: "forms-mask-input",
            label: "Mask Input",
            route: "/forms/mask-input",
          },
          {
            type: "page",
            id: "forms-number-field",
            label: "Number Field",
            route: "/forms/number-field",
          },
          {
            type: "page",
            id: "forms-radio",
            label: "Radio",
            route: "/forms/radio",
          },
          {
            type: "page",
            id: "forms-radio-group",
            label: "Radio Group",
            route: "/forms/radio-group",
          },
          {
            type: "page",
            id: "forms-select",
            label: "Select",
            route: "/forms/select",
          },
          {
            type: "page",
            id: "forms-slider",
            label: "Slider",
            route: "/forms/slider",
          },
          {
            type: "page",
            id: "forms-switch",
            label: "Switch",
            route: "/forms/switch",
          },
          {
            type: "page",
            id: "forms-textarea",
            label: "Textarea",
            route: "/forms/textarea",
          },
          {
            type: "page",
            id: "forms-toggle-group",
            label: "Toggle Group",
            route: "/forms/toggle-group",
          },
        ],
      },
    ],
  },
] as const satisfies NavTree<AppNavKeys>;

export type AppNavId = NavId<typeof APP_NAV>;
export type AppResolvedNav = ResolvedNavTree<
  ResolvedNavKeysOf<AppNavKeys, typeof APP_NAV>
>;
export type AppResolvedPanel = AppResolvedNav[number];
export type AppResolvedNode = AppResolvedPanel["children"][number];

export const WORKSPACE_PANEL_ID = "workspace" satisfies AppResolvedPanel["id"];

/** Resolves the tree. The docs have no gates, so it takes no conditions or values. Server-safe. */
export const resolveAppNav = createResolveNav<AppNavKeys>();

/** The resolved tree. It is the same for every request, so it is resolved once. */
export const APP_PANELS = resolveAppNav(APP_NAV, {
  conditions: {},
  values: {},
});
