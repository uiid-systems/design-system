import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/indicators/src/status/status.examples";

export const metadata: Metadata = {
  title: "Status",
};

export default function StatusPage() {
  return <ComponentPage of="indicators/status" examples={Examples} />;
}
