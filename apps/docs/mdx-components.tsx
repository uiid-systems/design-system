import { CodeInline, Stack, Text } from "@uiid/design-system";
import type { MDXComponents } from "mdx/types";

import { DocsPage, H2, H3, toSections } from "@/components/docs";

const components: MDXComponents = {
  wrapper: ({ children }) => (
    <DocsPage sections={toSections(children)}>
      <Stack data-slot="mdx-page" gap={6} w="full">
        {children}
      </Stack>
    </DocsPage>
  ),
  h1: ({ children }) => (
    <Text render={<h1 />} size={5} weight="semibold">
      {children}
    </Text>
  ),
  h2: H2,
  h3: H3,
  p: ({ children }) => <Text render={<p />}>{children}</Text>,
  code: ({ children }) => <CodeInline>{children}</CodeInline>,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
