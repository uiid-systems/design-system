import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/ai/src/conversation/conversation.examples";

export const metadata: Metadata = {
  title: "Conversation",
};

export default function ConversationPage() {
  return <ComponentPage of="ai/conversation" examples={Examples} />;
}
