import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/forms/src/form/form.examples";

export const metadata: Metadata = {
  title: "Form",
};

export default function FormPage() {
  return <ComponentPage of="forms/form" examples={Examples} />;
}
