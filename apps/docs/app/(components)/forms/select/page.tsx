import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/forms/src/select/select.examples";

export const metadata: Metadata = {
  title: "Select",
};

export default function SelectPage() {
  return <ComponentPage of="forms/select" examples={Examples} />;
}
