import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/navigation/src/accordion/accordion.examples";

export const metadata: Metadata = {
  title: "Accordion",
};

export default function AccordionPage() {
  return <ComponentPage of="navigation/accordion" examples={Examples} />;
}
