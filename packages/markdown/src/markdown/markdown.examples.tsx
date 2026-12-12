"use client";

import { useEffect, useState } from "react";
import type { ComponentPropsWithoutRef } from "react";

import { Markdown } from "./markdown";
import type { MarkdownOverrides } from "./markdown.types";

const RESPONSE = `## Streaming markdown

Here is a response with **bold**, *emphasis*, \`inline code\` and a [link](https://example.com).

- A list item
- Another with ~~strikethrough~~

\`\`\`ts
const answer = 42;
\`\`\`

> A closing thought.`;

export const Basic = () => <Markdown>{RESPONSE}</Markdown>;

/** Replays the response a few characters at a time, then pauses and restarts. */
export const Streaming = ({ reveal = false }: { reveal?: boolean }) => {
  const [length, setLength] = useState(0);
  const done = length >= RESPONSE.length;

  useEffect(() => {
    const id = setTimeout(
      () => setLength(done ? 0 : length + 3),
      done ? 2000 : 40,
    );
    return () => clearTimeout(id);
  }, [length, done]);

  return (
    <Markdown streaming={!done} reveal={reveal}>
      {RESPONSE.slice(0, length)}
    </Markdown>
  );
};

export const StreamingReveal = () => <Streaming reveal />;

const ExternalLink = (props: ComponentPropsWithoutRef<"a">) => (
  <a {...props} target="_blank" rel="noopener noreferrer" />
);

const externalLinks: MarkdownOverrides = { a: ExternalLink };

const NARROW_TABLE = `| Package | Version | Size |
| --- | --- | ---: |
| tokens | 0.10.0 | 4.2 kB |
| typography | 0.10.0 | 11.8 kB |
| markdown | 0.10.0 | 23.1 kB |`;

const WIDE_TABLE = `| Sales region | Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| North America | 128,400 | 131,950 | 140,210 | 138,700 | 145,020 | 151,380 | 149,900 | 152,640 | 158,110 | 161,470 | 166,830 | 174,200 | 1,798,810 |
| Europe | 98,120 | 101,440 | 99,870 | 104,310 | 108,650 | 111,020 | 109,540 | 113,880 | 116,210 | 119,760 | 122,390 | 127,940 | 1,333,130 |
| Asia Pacific | 87,560 | 90,230 | 94,810 | 97,440 | 101,160 | 104,720 | 108,390 | 111,050 | 115,630 | 118,270 | 121,940 | 129,580 | 1,280,780 |`;

/** A table that fits its container, and one wider than it that scrolls sideways inside it. */
export const Tables = () => (
  <Markdown>
    {`A narrow table:\n\n${NARROW_TABLE}\n\nA wide one scrolls sideways:\n\n${WIDE_TABLE}`}
  </Markdown>
);

/** Opens every link in a new tab, through a link override defined once outside render. */
export const ExternalLinks = () => (
  <Markdown overrides={externalLinks}>
    {"Read [the docs](https://example.com) before you start."}
  </Markdown>
);
