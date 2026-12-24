import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/tables/src/table/table.examples";

export const metadata: Metadata = {
  title: "Table",
};

export default function TablePage() {
  return <ComponentPage of="tables/table" examples={Examples} />;
}
