import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/forms/src/combobox/combobox.examples";

export const metadata: Metadata = {
  title: "Combobox",
};

export default function ComboboxPage() {
  return <ComponentPage of="forms/combobox" examples={Examples} />;
}
