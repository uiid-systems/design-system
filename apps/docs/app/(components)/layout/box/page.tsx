import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/layout/src/box/box.examples";

export const metadata: Metadata = {
  title: "Box",
};

export default function BoxPage() {
  return <ComponentPage of="layout/box" examples={Examples} />;
}
