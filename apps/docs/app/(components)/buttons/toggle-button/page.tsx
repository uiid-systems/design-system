import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/buttons/src/toggle-button/toggle-button.examples";

export const metadata: Metadata = {
  title: "Toggle Button",
};

export default function ToggleButtonPage() {
  return <ComponentPage of="buttons/toggle-button" examples={Examples} />;
}
