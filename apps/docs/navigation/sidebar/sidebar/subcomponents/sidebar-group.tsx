"use client";

import { Menu } from "@base-ui/react/menu";
import {
  Box,
  CollapsiblePanel,
  CollapsibleRoot,
  CollapsibleTrigger,
  Separator,
} from "@uiid/design-system";
import { ChevronRightIcon } from "@uiid/icons";
import {
  useEffectEvent,
  useLayoutEffect,
  useRef,
  type AriaAttributes,
  type KeyboardEvent,
  type ReactElement,
} from "react";
import { flushSync } from "react-dom";

import { useSidebar } from "../../provider/useSidebar";
import { useSidebarFlyout } from "../sidebar-flyout-context";
import {
  focusedFlyoutId,
  groupHeader,
  showFlyout,
} from "../sidebar-flyout.utils";
import { railHidden, useSidebarRail } from "../sidebar-rail-context";
import { SIDEBAR_FLYOUT_CLOSE_DELAY } from "../sidebar.constants";
import type { SidebarBadgeProps, SidebarGroupProps } from "../sidebar.types";
import { SidebarRow } from "./sidebar-row";
import { SidebarSubList } from "./sidebar-sub-list";

import styles from "../sidebar.module.css";

const withoutPanelAria = <P extends AriaAttributes>({
  "aria-expanded": _expanded,
  "aria-controls": _controls,
  ...props
}: P) => props;

/** A header that opens and closes its `SidebarSubItem`s. Its open state is the provider's `openGroups`. */
export const SidebarGroup = ({
  id,
  label,
  icon,
  active,
  indicator,
  railRender,
  children,
  className,
}: SidebarGroupProps) => {
  const { openGroups, setGroupOpen, setCollapsed, panel, setPanel } =
    useSidebar();
  const rail = useSidebarRail();
  const flyout = useSidebarFlyout();
  const open = openGroups.includes(id);
  // Open, the children show their own badges. The rail never shows them, so its dot ignores `open`.
  const badge: SidebarBadgeProps | undefined =
    indicator && (rail || !open)
      ? { indicator: true, description: indicator.description }
      : undefined;
  // Expanded, the trigger stays mounted but inert, so the header button keeps focus as the sidebar expands.
  const flyoutTrigger = (element: ReactElement, link: boolean) =>
    flyout ? (
      <Menu.Trigger
        handle={flyout.handle}
        payload={{ id, label, children }}
        openOnHover={rail}
        closeDelay={SIDEBAR_FLYOUT_CLOSE_DELAY}
        nativeButton={!link}
        // Base UI gives a non-button trigger `role="button"`, which would hide the link.
        role={undefined}
        aria-haspopup={rail ? "menu" : undefined}
        render={element}
      />
    ) : (
      element
    );

  const ref = useRef<HTMLLIElement>(null);
  const hasFocus = useRef(false);
  const flyoutHeld = useRef(false);

  const handle = flyout?.handle;

  // Not after a click, which follows the icon's link.
  const showOnFocus = (header: HTMLElement) => {
    if (flyoutHeld.current) return;
    if (rail && handle && header.matches(":focus-visible"))
      showFlyout(handle, header);
  };

  // The header is a button expanded and can be a link in the rail, and the rail hides the sub-items. So when focus is in
  // the group as the sidebar collapses or expands, it moves to the new header instead of dropping to the body. Expanding
  // closes the flyout, so focus in there comes back too.
  const onRailChange = useEffectEvent(() => {
    const header = groupHeader(ref.current);
    if (!header || !(hasFocus.current || focusedFlyoutId() === id)) return;
    // The flyout would cover the panel that brought the rail.
    flyoutHeld.current = panel !== null;
    header.focus();
    // When the header is the same button in both states, focus doesn't move, so it has no event to show the flyout.
    showOnFocus(header);
    flyoutHeld.current = false;
  });
  useLayoutEffect(() => onRailChange(), [rail]);

  // Base UI puts an open menu next in the Tab order. Closing it first lets Tab go on to the next icon.
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Tab" || !rail || !handle?.isOpen) return;
    flushSync(() => handle.close());
  };

  /*
   * One `<li>` in both states keeps the label and rows mounted. Without `railRender`, the rail icon is the same
   * trigger, so it keeps focus as the sidebar expands; there it opens the group and expands the sidebar.
   */
  return (
    <SidebarRow
      slot="sidebar-group"
      id={id}
      label={label}
      icon={icon}
      active={active}
      badge={badge}
      className={className}
      flyoutTrigger={rail && !!flyout}
      // In the rail, one handler opens the group and expands the sidebar.
      root={
        <CollapsibleRoot
          render={<li ref={ref} />}
          onKeyDown={onKeyDown}
          onFocus={(event) => {
            hasFocus.current = true;
            if (event.target === groupHeader(event.currentTarget))
              showOnFocus(event.target);
          }}
          onBlur={() => {
            hasFocus.current = false;
          }}
          open={open}
          onOpenChange={(next) => {
            if (!rail) return setGroupOpen(id, next);
            setGroupOpen(id, true);
            setPanel(null);
            setCollapsed(false);
          }}
        />
      }
      // In the rail the icon controls the flyout, not the panel, so the menu reports its own state.
      render={
        rail && railRender ? (
          flyoutTrigger(railRender, true)
        ) : (
          <CollapsibleTrigger
            render={(props) =>
              flyoutTrigger(
                <button
                  type="button"
                  {...(rail ? withoutPanelAria(props) : props)}
                />,
                false,
              )
            }
          />
        )
      }
      after={
        // Pinned to the top, the rows are revealed in place as the panel grows, rather than sliding down.
        <CollapsiblePanel
          data-slot="sidebar-group-panel"
          {...railHidden(rail)}
          inert={rail}
          instant={false}
          ay="start"
          className={styles["sidebar-group-panel"]}
        >
          <SidebarSubList>{children}</SidebarSubList>
          {/* Padding, not margin, so the panel's measured height includes it. */}
          <Box
            pt={1}
            pb={2}
            {...railHidden(rail)}
            className={styles["sidebar-rail-fade"]}
          >
            <Separator aria-hidden data-slot="sidebar-group-separator" />
          </Box>
        </CollapsiblePanel>
      }
    >
      <ChevronRightIcon
        aria-hidden
        data-slot="sidebar-group-chevron"
        className={styles["sidebar-group-chevron"]}
      />
    </SidebarRow>
  );
};
SidebarGroup.displayName = "SidebarGroup";
