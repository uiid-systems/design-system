import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/forms/src/toggle-group/toggle-group.examples";

export const metadata: Metadata = {
  title: "Toggle Group",
};

export default function ToggleGroupPage() {
  return <ComponentPage of="forms/toggle-group" examples={Examples} />;
}
