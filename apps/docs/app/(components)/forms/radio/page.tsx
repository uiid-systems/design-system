import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/forms/src/radio/radio.examples";

export const metadata: Metadata = {
  title: "Radio",
};

export default function RadioPage() {
  return <ComponentPage of="forms/radio" examples={Examples} />;
}
