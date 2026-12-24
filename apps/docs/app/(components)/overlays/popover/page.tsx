import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/overlays/src/popover/popover.examples";

export const metadata: Metadata = {
  title: "Popover",
};

export default function PopoverPage() {
  return <ComponentPage of="overlays/popover" examples={Examples} />;
}
