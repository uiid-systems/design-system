import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/buttons/src/button/button.examples";

export const metadata: Metadata = {
  title: "Button",
};

export default function ButtonPage() {
  return <ComponentPage of="buttons/button" examples={Examples} />;
}
