import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/interactive/src/collapsible/collapsible.examples";

export const metadata: Metadata = {
  title: "Collapsible",
};

export default function CollapsiblePage() {
  return <ComponentPage of="interactive/collapsible" examples={Examples} />;
}
