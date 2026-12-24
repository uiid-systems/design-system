import { Text } from "@uiid/design-system";
import type { Metadata } from "next";
import Link from "next/link";

import { Main } from "@/components/main";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <Main title="Page not found">
      <Text render={<p />}>
        There is no page at this address.{" "}
        <Text render={<Link href="/" />}>Go to the home page</Text>.
      </Text>
    </Main>
  );
}
