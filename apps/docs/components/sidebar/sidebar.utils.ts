import type { AppResolvedNode } from "@/nav";

import type {
  SidebarBadges,
  SidebarGroupNode,
  SidebarLinkNode,
  SidebarPageNode,
} from "./sidebar.types";

/** A group's pages and externals, with any nested group's flattened in, since sub-items don't nest. */
export function groupLinks(nodes: AppResolvedNode[]): SidebarLinkNode[] {
  return nodes.flatMap((node) => {
    if (node.type === "group") return groupLinks(node.children);
    return node.type === "detail" ? [] : [node];
  });
}

/** The page a group's rail icon opens: its first page the user can open. */
export function firstVisiblePage(
  group: SidebarGroupNode,
): SidebarPageNode | undefined {
  return groupLinks(group.children).find(
    (node): node is SidebarPageNode => node.type === "page" && !node.disabled,
  );
}

/** A dot for a group or panel that holds badged pages, explained by their descriptions. */
export function linksIndicator(
  nodes: AppResolvedNode[],
  badges: SidebarBadges,
) {
  const descriptions = groupLinks(nodes).flatMap(
    (node) => badges[node.id]?.description ?? [],
  );
  return descriptions.length > 0
    ? { description: descriptions.join("; ") }
    : undefined;
}
