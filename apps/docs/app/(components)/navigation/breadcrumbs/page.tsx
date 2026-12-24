import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/navigation/src/breadcrumbs/breadcrumbs.examples";

export const metadata: Metadata = {
  title: "Breadcrumbs",
};

export default function BreadcrumbsPage() {
  return <ComponentPage of="navigation/breadcrumbs" examples={Examples} />;
}
