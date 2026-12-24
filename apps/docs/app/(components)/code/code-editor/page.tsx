import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/code/src/code-editor/code-editor.examples";

export const metadata: Metadata = {
  title: "Code Editor",
};

export default function CodeEditorPage() {
  return <ComponentPage of="code/code-editor" examples={Examples} />;
}
