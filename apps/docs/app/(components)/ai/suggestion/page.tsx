import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/ai/src/suggestion/suggestion.examples";

export const metadata: Metadata = {
  title: "Suggestion",
};

export default function SuggestionPage() {
  return <ComponentPage of="ai/suggestion" examples={Examples} />;
}
