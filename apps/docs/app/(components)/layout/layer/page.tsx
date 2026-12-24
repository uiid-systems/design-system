import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/layout/src/layer/layer.examples";

export const metadata: Metadata = {
  title: "Layer",
};

export default function LayerPage() {
  return <ComponentPage of="layout/layer" examples={Examples} />;
}
