import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/cards/src/collapsible-card/collapsible-card.examples";

export const metadata: Metadata = {
  title: "Collapsible Card",
};

export default function CollapsibleCardPage() {
  return <ComponentPage of="cards/collapsible-card" examples={Examples} />;
}
