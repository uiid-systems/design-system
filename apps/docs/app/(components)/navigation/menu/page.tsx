import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/navigation/src/menu/menu.examples";

export const metadata: Metadata = {
  title: "Menu",
};

export default function MenuPage() {
  return <ComponentPage of="navigation/menu" examples={Examples} />;
}
