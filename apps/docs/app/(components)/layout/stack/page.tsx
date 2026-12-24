import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/layout/src/stack/stack.examples";

export const metadata: Metadata = {
  title: "Stack",
};

export default function StackPage() {
  return <ComponentPage of="layout/stack" examples={Examples} />;
}
