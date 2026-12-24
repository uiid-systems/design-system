import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/forms/src/switch/switch.examples";

export const metadata: Metadata = {
  title: "Switch",
};

export default function SwitchPage() {
  return <ComponentPage of="forms/switch" examples={Examples} />;
}
