import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/forms/src/radio-group/radio-group.examples";

export const metadata: Metadata = {
  title: "Radio Group",
};

export default function RadioGroupPage() {
  return <ComponentPage of="forms/radio-group" examples={Examples} />;
}
