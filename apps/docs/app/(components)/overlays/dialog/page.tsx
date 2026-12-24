import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/overlays/src/dialog/dialog.examples";

export const metadata: Metadata = {
  title: "Dialog",
};

export default function DialogPage() {
  return <ComponentPage of="overlays/dialog" examples={Examples} />;
}
