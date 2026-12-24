import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/layout/src/separator/separator.examples";

export const metadata: Metadata = {
  title: "Separator",
};

export default function SeparatorPage() {
  return <ComponentPage of="layout/separator" examples={Examples} />;
}
