import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/overlays/src/tooltip/tooltip.examples";

export const metadata: Metadata = {
  title: "Tooltip",
};

export default function TooltipPage() {
  return <ComponentPage of="overlays/tooltip" examples={Examples} />;
}
