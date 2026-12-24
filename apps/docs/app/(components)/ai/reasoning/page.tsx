import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/ai/src/reasoning/reasoning.examples";

export const metadata: Metadata = {
  title: "Reasoning",
};

export default function ReasoningPage() {
  return <ComponentPage of="ai/reasoning" examples={Examples} />;
}
