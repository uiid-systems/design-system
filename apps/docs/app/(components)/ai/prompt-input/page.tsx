import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/ai/src/prompt-input/prompt-input.examples";

export const metadata: Metadata = {
  title: "Prompt Input",
};

export default function PromptInputPage() {
  return <ComponentPage of="ai/prompt-input" examples={Examples} />;
}
