import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/ai/src/tool/tool.examples";

export const metadata: Metadata = {
  title: "Tool",
};

export default function ToolPage() {
  return <ComponentPage of="ai/tool" examples={Examples} />;
}
