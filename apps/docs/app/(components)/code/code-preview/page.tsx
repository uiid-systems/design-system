import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/code/src/code-preview/code-preview.examples";

export const metadata: Metadata = {
  title: "Code Preview",
};

export default function CodePreviewPage() {
  return <ComponentPage of="code/code-preview" examples={Examples} />;
}
