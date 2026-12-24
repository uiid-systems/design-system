import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/layout/src/switch-render/switch-render.examples";

export const metadata: Metadata = {
  title: "Switch Render",
};

export default function SwitchRenderPage() {
  return <ComponentPage of="layout/switch-render" examples={Examples} />;
}
