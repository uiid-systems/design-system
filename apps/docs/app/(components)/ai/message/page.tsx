import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/ai/src/message/message.examples";

export const metadata: Metadata = {
  title: "Message",
};

export default function MessagePage() {
  return <ComponentPage of="ai/message" examples={Examples} />;
}
