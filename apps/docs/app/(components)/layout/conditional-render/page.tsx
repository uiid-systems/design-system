import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/layout/src/conditional-render/conditional-render.examples";

export const metadata: Metadata = {
  title: "Conditional Render",
};

export default function ConditionalRenderPage() {
  return <ComponentPage of="layout/conditional-render" examples={Examples} />;
}
