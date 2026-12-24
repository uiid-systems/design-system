import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/forms/src/number-field/number-field.examples";

export const metadata: Metadata = {
  title: "Number Field",
};

export default function NumberFieldPage() {
  return <ComponentPage of="forms/number-field" examples={Examples} />;
}
