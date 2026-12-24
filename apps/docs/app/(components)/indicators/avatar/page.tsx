import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/indicators/src/avatar/avatar.examples";

export const metadata: Metadata = {
  title: "Avatar",
};

export default function AvatarPage() {
  return <ComponentPage of="indicators/avatar" examples={Examples} />;
}
