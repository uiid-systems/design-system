import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/interactive/src/sortable/sortable.examples";

export const metadata: Metadata = {
  title: "Sortable",
};

export default function SortablePage() {
  return <ComponentPage of="interactive/sortable" examples={Examples} />;
}
