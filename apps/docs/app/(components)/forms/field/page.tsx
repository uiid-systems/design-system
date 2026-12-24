import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/forms/src/field/field.examples";

export const metadata: Metadata = {
  title: "Field",
};

export default function FieldPage() {
  return <ComponentPage of="forms/field" examples={Examples} />;
}
