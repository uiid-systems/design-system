import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/indicators/src/progress/progress.examples";

export const metadata: Metadata = {
  title: "Progress",
};

export default function ProgressPage() {
  return <ComponentPage of="indicators/progress" examples={Examples} />;
}
