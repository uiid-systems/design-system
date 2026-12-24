"use client";

import { WORKSPACE_PANEL_ID, type AppResolvedNode } from "@/nav";
import {
  Sidebar as BaseSidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarPageSection,
  SidebarSection,
  SidebarSubItem,
} from "@/navigation/sidebar";

import { SIDEBAR_TOP_IDS } from "./sidebar.constants";
import { useActiveNav, useExpectedPagePanels } from "./sidebar.hooks";
import { sidebarIcon } from "./sidebar.icons";
import { linkRender, rowLink } from "./sidebar.links";
import type { SidebarProps } from "./sidebar.types";
import { firstVisiblePage, groupLinks, linksIndicator } from "./sidebar.utils";
import { SidebarHeader } from "./subcomponents";

const NO_BADGES = {};

/**
 * The app's sidebar, mapped from the resolved nav tree. The workspace panel
 * is the main nav, with a few rows above its labelled section. Render it inside
 * a `SidebarProvider`.
 */
export const Sidebar = ({
  panels,
  title,
  badges = NO_BADGES,
}: SidebarProps) => {
  const active = useActiveNav(panels);
  const expected = useExpectedPagePanels();
  const workspaceActive =
    active?.panel.id === WORKSPACE_PANEL_ID ? active : undefined;
  const activePageId = workspaceActive?.page.id;
  const activeGroupId = workspaceActive?.group?.id;

  const workspacePanel = panels.find(
    (panel) => panel.id === WORKSPACE_PANEL_ID,
  );
  const nodes = workspacePanel?.children ?? [];
  const top = nodes.filter((node) => SIDEBAR_TOP_IDS.has(node.id));
  const rest = nodes.filter((node) => !SIDEBAR_TOP_IDS.has(node.id));

  const renderNode = (node: AppResolvedNode) => {
    if (node.type === "detail") return null;
    if (node.type === "group") {
      const railPage = firstVisiblePage(node);
      return (
        <SidebarGroup
          key={node.id}
          id={node.id}
          label={node.label}
          icon={sidebarIcon(node.id)}
          active={node.id === activeGroupId}
          indicator={linksIndicator(node.children, badges)}
          railRender={railPage && linkRender(railPage)}
        >
          {groupLinks(node.children).map((child) => (
            <SidebarSubItem
              key={child.id}
              id={child.id}
              label={child.label}
              active={child.id === activePageId}
              badge={badges[child.id]}
              {...rowLink(child)}
            />
          ))}
        </SidebarGroup>
      );
    }
    return (
      <SidebarItem
        key={node.id}
        id={node.id}
        label={node.label}
        icon={sidebarIcon(node.id)}
        active={node.id === activePageId}
        badge={badges[node.id]}
        {...rowLink(node)}
      />
    );
  };

  return (
    <BaseSidebar>
      <SidebarHeader title={title} />
      <SidebarContent>
        {top.length > 0 && (
          <SidebarSection>{top.map(renderNode)}</SidebarSection>
        )}
        {rest.length > 0 && (
          <SidebarSection label={workspacePanel?.label}>
            {rest.map(renderNode)}
          </SidebarSection>
        )}
        <SidebarPageSection label="This page" expected={expected} />
      </SidebarContent>
    </BaseSidebar>
  );
};
Sidebar.displayName = "Sidebar";
