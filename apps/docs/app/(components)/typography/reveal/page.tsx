import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/typography/src/reveal/reveal.examples";

export const metadata: Metadata = {
  title: "Reveal",
};

export default function RevealPage() {
  return <ComponentPage of="typography/reveal" examples={Examples} />;
}
