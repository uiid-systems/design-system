import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/code/src/code-inline/code-inline.examples";

export const metadata: Metadata = {
  title: "Code Inline",
};

export default function CodeInlinePage() {
  return <ComponentPage of="code/code-inline" examples={Examples} />;
}
