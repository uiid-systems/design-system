import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/forms/src/mask-input/mask-input.examples";

export const metadata: Metadata = {
  title: "Mask Input",
};

export default function MaskInputPage() {
  return <ComponentPage of="forms/mask-input" examples={Examples} />;
}
