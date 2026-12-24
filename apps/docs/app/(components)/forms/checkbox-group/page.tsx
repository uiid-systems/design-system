import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/forms/src/checkbox-group/checkbox-group.examples";

export const metadata: Metadata = {
  title: "Checkbox Group",
};

export default function CheckboxGroupPage() {
  return <ComponentPage of="forms/checkbox-group" examples={Examples} />;
}
