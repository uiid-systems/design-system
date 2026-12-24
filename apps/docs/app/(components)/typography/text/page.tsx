import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/typography/src/text/text.examples";

export const metadata: Metadata = {
  title: "Text",
};

export default function TextPage() {
  return <ComponentPage of="typography/text" examples={Examples} />;
}
