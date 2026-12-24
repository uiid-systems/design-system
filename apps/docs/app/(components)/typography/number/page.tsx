import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/typography/src/number/number.examples";

export const metadata: Metadata = {
  title: "Number",
};

export default function NumberPage() {
  return <ComponentPage of="typography/number" examples={Examples} />;
}
