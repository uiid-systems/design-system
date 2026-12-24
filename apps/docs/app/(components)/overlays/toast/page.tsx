import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/overlays/src/toast/toast.examples";

export const metadata: Metadata = {
  title: "Toast",
};

export default function ToastPage() {
  return <ComponentPage of="overlays/toast" examples={Examples} />;
}
