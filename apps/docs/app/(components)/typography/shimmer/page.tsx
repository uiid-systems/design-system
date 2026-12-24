import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/typography/src/shimmer/shimmer.examples";

export const metadata: Metadata = {
  title: "Shimmer",
};

export default function ShimmerPage() {
  return <ComponentPage of="typography/shimmer" examples={Examples} />;
}
