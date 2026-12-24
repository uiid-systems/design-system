import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/forms/src/autocomplete/autocomplete.examples";

export const metadata: Metadata = {
  title: "Autocomplete",
};

export default function AutocompletePage() {
  return <ComponentPage of="forms/autocomplete" examples={Examples} />;
}
