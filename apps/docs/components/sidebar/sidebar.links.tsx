import Link from "next/link";
import type { ReactElement } from "react";

import { BASE_PATH } from "@/nav";
import { toNavHref } from "@/navigation/model";

import type { SidebarLinkNode, SidebarPageNode } from "./sidebar.types";

const pageHref = (page: SidebarPageNode) =>
  toNavHref(page, { basePath: BASE_PATH });

export const linkRender = (node: SidebarLinkNode): ReactElement =>
  node.type === "external" ? (
    <a href={node.href} target="_blank" rel="noreferrer" />
  ) : (
    <Link href={pageHref(node)} />
  );

/** A disabled row gets no link: given one, the sidebar would render it, and it would still navigate. */
export const rowLink = (node: SidebarLinkNode) =>
  node.disabled ? { disabled: node.disabled } : { render: linkRender(node) };
