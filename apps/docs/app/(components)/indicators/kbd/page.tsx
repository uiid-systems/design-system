import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/indicators/src/kbd/kbd.examples";

export const metadata: Metadata = {
  title: "Kbd",
};

export default function KbdPage() {
  return <ComponentPage of="indicators/kbd" examples={Examples} />;
}
