import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/interactive/src/resizable/resizable.examples";

export const metadata: Metadata = {
  title: "Resizable",
};

export default function ResizablePage() {
  return <ComponentPage of="interactive/resizable" examples={Examples} />;
}
