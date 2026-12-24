import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/navigation/src/context-menu/context-menu.examples";

export const metadata: Metadata = {
  title: "Context Menu",
};

export default function ContextMenuPage() {
  return <ComponentPage of="navigation/context-menu" examples={Examples} />;
}
