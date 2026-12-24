import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/navigation/src/pagination/pagination.examples";

export const metadata: Metadata = {
  title: "Pagination",
};

export default function PaginationPage() {
  return <ComponentPage of="navigation/pagination" examples={Examples} />;
}
