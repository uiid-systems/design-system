import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/indicators/src/badge/badge.examples";

export const metadata: Metadata = {
  title: "Badge",
};

export default function BadgePage() {
  return <ComponentPage of="indicators/badge" examples={Examples} />;
}
