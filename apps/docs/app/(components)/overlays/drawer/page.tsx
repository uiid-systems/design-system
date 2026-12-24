import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/overlays/src/drawer/drawer.examples";

export const metadata: Metadata = {
  title: "Drawer",
};

export default function DrawerPage() {
  return <ComponentPage of="overlays/drawer" examples={Examples} />;
}
