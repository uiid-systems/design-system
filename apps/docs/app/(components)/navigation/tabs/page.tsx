import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/navigation/src/tabs/tabs.examples";

export const metadata: Metadata = {
  title: "Tabs",
};

export default function TabsPage() {
  return <ComponentPage of="navigation/tabs" examples={Examples} />;
}
