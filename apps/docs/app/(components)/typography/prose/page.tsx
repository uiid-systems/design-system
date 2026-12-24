import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/typography/src/prose/prose.examples";

export const metadata: Metadata = {
  title: "Prose",
};

export default function ProsePage() {
  return <ComponentPage of="typography/prose" examples={Examples} />;
}
