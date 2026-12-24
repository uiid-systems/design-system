import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/layout/src/group/group.examples";

export const metadata: Metadata = {
  title: "Group",
};

export default function GroupPage() {
  return <ComponentPage of="layout/group" examples={Examples} />;
}
