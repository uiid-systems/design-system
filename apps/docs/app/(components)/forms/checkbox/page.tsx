import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/forms/src/checkbox/checkbox.examples";

export const metadata: Metadata = {
  title: "Checkbox",
};

export default function CheckboxPage() {
  return <ComponentPage of="forms/checkbox" examples={Examples} />;
}
