import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/cards/src/card/card.examples";

export const metadata: Metadata = {
  title: "Card",
};

export default function CardPage() {
  return <ComponentPage of="cards/card" examples={Examples} />;
}
