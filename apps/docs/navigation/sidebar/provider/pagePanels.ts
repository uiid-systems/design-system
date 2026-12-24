import type { SidebarPanelTriggerProps } from "../sidebar/sidebar.types";

/** What the sidebar needs to draw a page panel's row. The page draws the panel itself. */
export type PagePanel = Pick<
  SidebarPanelTriggerProps,
  "value" | "label" | "icon"
>;

/** Adds a panel at the end. One with the same id is replaced where it is, so a new label doesn't move its row. */
export const declarePagePanel = (
  panels: PagePanel[],
  panel: PagePanel,
): PagePanel[] =>
  panels.some(({ value }) => value === panel.value)
    ? panels.map((other) => (other.value === panel.value ? panel : other))
    : [...panels, panel];

export const removePagePanel = (
  panels: PagePanel[],
  value: string,
): PagePanel[] => panels.filter((panel) => panel.value !== value);

/** The open panel once a page has declared one. */
export const panelAfterDeclaring = (
  open: string | null,
  value: string,
  startsOpen: boolean,
) => (startsOpen ? value : open);

/** The open panel once a page has taken one away. Another panel stays open. */
export const panelAfterRemoving = (open: string | null, value: string) =>
  open === value ? null : open;

/** A panel holds the sidebar at the rail without touching `collapsed`, so closing it goes back to that. */
export const showsRail = (collapsed: boolean, open: string | null) =>
  collapsed || open !== null;

type Update<T> = (next: (previous: T) => T) => void;

/** What a page does to the sidebar, given the setters of the declared panels and of the open one. */
export const pagePanelActions = (
  setPagePanels: Update<PagePanel[]>,
  setPanel: Update<string | null>,
) => ({
  /** Adds a panel's row, or updates it. */
  declare: (panel: PagePanel) =>
    setPagePanels((previous) => declarePagePanel(previous, panel)),
  /** Opens a panel its page has just brought, if it starts open. */
  arrive: (value: string, startsOpen: boolean) =>
    setPanel((open) => panelAfterDeclaring(open, value, startsOpen)),
  /** Takes a panel's row away, and closes the panel if it's open. */
  remove: (value: string) => {
    setPagePanels((previous) => removePagePanel(previous, value));
    setPanel((open) => panelAfterRemoving(open, value));
  },
});

export type PagePanelActions = ReturnType<typeof pagePanelActions>;
