import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/code/src/code-block/code-block.examples";

export const metadata: Metadata = {
  title: "Code Block",
};

export default function CodeBlockPage() {
  return <ComponentPage of="code/code-block" examples={Examples} />;
}
