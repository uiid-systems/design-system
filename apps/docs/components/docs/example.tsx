import fs from "node:fs/promises";
import path from "node:path";

import { CodePreview, highlight, Stack } from "@uiid/design-system";

import { exampleSource } from "../../../../packages/config/scripts/component-readme";

const PACKAGES_DIR = path.resolve(process.cwd(), "../../packages");

const LANGUAGE = "tsx";

/** Reads a named export's source from a component's examples file. */
async function getExampleSource(of: string, name: string) {
  const [pkg, component] = of.split("/");
  const file = path.join(
    PACKAGES_DIR,
    pkg,
    "src",
    component,
    `${component}.examples.tsx`,
  );

  return exampleSource(await fs.readFile(file, "utf-8"), name);
}

type ExampleProps = React.PropsWithChildren<{
  /** Path to a component within packages, e.g. "buttons/button" */
  of?: string;
  /** Named export in the component's examples file, e.g. "Variants" */
  name?: string;
  /** Add a reset button that remounts the example, for examples that animate on load */
  resettable?: boolean;
}>;

/** Frames a live component example with its source, parallel to a Storybook story. */
export async function Example({
  of,
  name,
  resettable,
  children,
}: ExampleProps) {
  const code = of && name ? await getExampleSource(of, name) : undefined;
  // Highlighted here so CodePreview never loads Shiki on the client.
  const html = code ? await highlight(code, LANGUAGE) : undefined;

  return (
    <Stack data-slot="example">
      <CodePreview
        code={code}
        html={html}
        language={LANGUAGE}
        resettable={resettable}
      >
        {children}
      </CodePreview>
    </Stack>
  );
}
