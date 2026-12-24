import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/lists/src/list/list.examples";

export const metadata: Metadata = {
  title: "List",
};

export default function ListPage() {
  return <ComponentPage of="lists/list" examples={Examples} />;
}
