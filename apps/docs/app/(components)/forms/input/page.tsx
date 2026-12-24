import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/forms/src/input/input.examples";

export const metadata: Metadata = {
  title: "Input",
};

export default function InputPage() {
  return <ComponentPage of="forms/input" examples={Examples} />;
}
