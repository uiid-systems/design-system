import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/forms/src/textarea/textarea.examples";

export const metadata: Metadata = {
  title: "Textarea",
};

export default function TextareaPage() {
  return <ComponentPage of="forms/textarea" examples={Examples} />;
}
