import { act, render, screen } from "@testing-library/react";
import { Prose } from "@uiid/typography";
import { useEffect } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Markdown } from "./markdown";
import * as Examples from "./markdown.examples";
import type { MarkdownOverrides } from "./markdown.types";

import streamStyles from "./markdown-streaming.module.css";
import styles from "./markdown.module.css";

const overrides: MarkdownOverrides = {
  a: (props: ComponentPropsWithoutRef<"a">) => (
    <a data-override="a" {...props} />
  ),
  img: (props: ComponentPropsWithoutRef<"img">) => (
    <img data-override="img" {...props} />
  ),
};

const source = `# Title

Some **bold** and *em* with \`code\` and a [link](https://example.com).

- one
- two

\`\`\`ts
const a = 1;
\`\`\`
`;

describe("Markdown", () => {
  let error: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    error = vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    expect(error).not.toHaveBeenCalled();
    vi.restoreAllMocks();
  });

  it("renders a complete document inside a Prose root", () => {
    const { container } = render(<Markdown>{source}</Markdown>);

    const root = container.firstElementChild!;
    expect(root).toHaveAttribute("data-slot", "markdown");
    expect(
      screen.getByRole("heading", { level: 1, name: "Title" }),
    ).toBeInTheDocument();
    expect(root.querySelector("strong")).toHaveTextContent("bold");
    expect(root.querySelector("em")).toHaveTextContent("em");
    expect(root.querySelector("p > code")).toHaveTextContent("code");
    expect(screen.getByRole("link", { name: "link" })).toHaveAttribute(
      "href",
      "https://example.com",
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(root.querySelector("pre > code")).toHaveTextContent("const a = 1;");
  });

  it("renders blocks as direct children of the root", () => {
    const { container } = render(<Markdown>{source}</Markdown>);

    const tags = Array.from(container.firstElementChild!.children).map(
      (el) => el.tagName,
    );
    expect(tags).toEqual(["H1", "P", "UL", "PRE"]);
  });

  it("renders a one-line string as a paragraph", () => {
    const { container } = render(<Markdown>Hello</Markdown>);

    expect(container.firstElementChild?.firstElementChild?.tagName).toBe("P");
  });

  describe("streaming", () => {
    const cut = [
      ["emphasis", "Hello **bold wor", "Hello bold wor"],
      ["italic", "Hello *ital wor", "Hello ital wor"],
      ["underscore italic", "Hello _ital wor", "Hello ital wor"],
      ["code span", "Run `pnpm bui", "Run"],
      ["strikethrough", "Not ~~this wor", "Not this wor"],
      ["link text", "See [the docs", "See the docs"],
      ["link url", "See [the docs](https://exa", "See the docs"],
      ["image", "Look ![alt text](https://exa", "Look"],
    ] as const;

    it.each(cut)(
      "renders a string cut mid-%s as plain text without raw delimiters",
      (_name, markdown, visible) => {
        const { container } = render(<Markdown streaming>{markdown}</Markdown>);

        const text = container.textContent ?? "";
        expect(text).toContain(visible);
        for (const delimiter of ["**", "*", "_", "`", "~~", "[", "]("]) {
          expect(text).not.toContain(delimiter);
        }
      },
    );

    it("renders an open fence as a growing code block", () => {
      const { container } = render(
        <Markdown streaming>
          {"Code:\n\n```ts\nconst a = 1;\nconst b"}
        </Markdown>,
      );

      expect(container.querySelector("pre > code")).toHaveTextContent(
        "const b",
      );
    });

    it("wraps without re-breaking lines while streaming, and as before once settled", () => {
      const { container, rerender } = render(
        <Markdown streaming>{"Hello wor"}</Markdown>,
      );
      const root = container.querySelector('[data-slot="markdown"]');
      expect(root).toHaveClass(streamStyles.streaming);

      rerender(<Markdown>{"Hello world"}</Markdown>);
      expect(root).not.toHaveClass(streamStyles.streaming);
    });

    it("keeps every word of finished text when off", () => {
      render(<Markdown>{"final text with a stray `backtick"}</Markdown>);

      expect(screen.getByText(/backtick/)).toBeInTheDocument();
    });
  });

  describe("reveal", () => {
    const animated = (root: HTMLElement) =>
      Array.from(root.querySelectorAll<HTMLElement>("[data-reveal-offset]"));
    const words = (root: HTMLElement) =>
      animated(root).map((w) => w.textContent?.trim());
    // A word's release commits, and schedules the next, only when its act ends, so step through.
    const wait = (ms: number) => {
      for (let t = 0; t < ms; t += 10) act(() => vi.advanceTimersByTime(10));
    };

    beforeEach(() => {
      vi.useFakeTimers({
        toFake: ["setTimeout", "clearTimeout", "performance"],
      });
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it("paces a burst of words out one at a time, each in an animated span", () => {
      const { container } = render(
        <Markdown streaming reveal>
          {"one two - three four "}
        </Markdown>,
      );

      expect(container).toHaveTextContent("");
      // The first word goes out at once, the rest one interval apart.
      wait(10);
      expect(words(container)).toEqual(["one"]);
      wait(40);
      expect(words(container)).toEqual(["one"]);
      wait(50);
      expect(words(container)).toEqual(["one", "two"]);
      // The dash is a marker, so it waits and goes out with the word after it.
      wait(70);
      expect(words(container)).toEqual(["one", "two", "-", "three"]);
      wait(400);
      expect(container).toHaveTextContent("one two - three four");
    });

    it("wraps without re-breaking lines until the last word has revealed", () => {
      const { container, rerender } = render(
        <Markdown streaming reveal>
          {"Hello there "}
        </Markdown>,
      );
      const root = container.querySelector('[data-slot="markdown"]');
      expect(root).toHaveClass(streamStyles.streaming);

      rerender(<Markdown reveal>{"Hello there"}</Markdown>);
      wait(100);
      expect(root).toHaveClass(streamStyles.streaming);

      wait(1000);
      expect(container.querySelector("p span")).toBeNull();
      expect(root).not.toHaveClass(streamStyles.streaming);
    });

    it("leaves finished text's wrapping alone", () => {
      const { container } = render(<Markdown reveal>{"Hello there"}</Markdown>);
      expect(container.querySelector('[data-slot="markdown"]')).not.toHaveClass(
        streamStyles.streaming,
      );
    });

    it("holds back the unfinished last word, then animates it when streaming stops", () => {
      const { container, rerender } = render(
        <Markdown streaming reveal>
          {"Hello the"}
        </Markdown>,
      );
      wait(1000);

      expect(container.textContent).toContain("Hello");
      expect(container.textContent).not.toContain("the");

      rerender(<Markdown reveal>{"Hello there"}</Markdown>);
      wait(300);

      expect(words(container)).toContain("there");
    });

    it("does not replay words already shown when they move into bold", () => {
      const { container, rerender } = render(
        <Markdown streaming reveal>
          {"Hello **bold "}
        </Markdown>,
      );
      wait(1000);
      rerender(
        <Markdown streaming reveal>
          {"Hello **bold word** next "}
        </Markdown>,
      );
      // Nothing has gone out for a while, so the next word goes out as soon as it arrives.
      wait(10);

      expect(container.querySelector("strong")).toHaveTextContent("bold word");
      expect(words(container)).not.toContain("Hello");
      expect(words(container)).not.toContain("bold");
      expect(words(container)).toContain("word");
    });

    it("resumes a remounted word partway through its animation", () => {
      const { container, rerender } = render(
        <Markdown streaming reveal>
          {"Hello **bold "}
        </Markdown>,
      );
      wait(400);
      rerender(
        <Markdown streaming reveal>
          {"Hello **bold word** "}
        </Markdown>,
      );
      wait(300);

      const bold = animated(container).find((w) => w.textContent === "bold ");
      expect(bold?.closest("strong")).not.toBeNull();
      const delay = parseFloat(bold?.style.animationDelay ?? "");
      expect(delay).toBeLessThan(0);
      expect(delay).toBeGreaterThan(-400);
    });

    it("reveals inline code whole and leaves code blocks unwrapped", () => {
      const { container } = render(
        <Markdown streaming reveal>
          {"Run `pnpm build` now\n\n```ts\nconst a = 1;\n```\n\nafter "}
        </Markdown>,
      );
      wait(100);

      expect(container.querySelector("p > code")).toBeNull();
      expect(container.querySelector("p code")?.parentElement).toHaveAttribute(
        "data-reveal-offset",
      );

      wait(1000);
      expect(container.querySelector("pre span")).toBeNull();
      expect(container.querySelector("pre > code")).toHaveTextContent(
        "const a = 1;",
      );
    });

    it("animates a regenerated reply that replaces one without stopping", () => {
      const { container, rerender } = render(
        <Markdown streaming reveal>
          {"First answer here "}
        </Markdown>,
      );
      // Long enough that the first answer's words have settled, so offset 0 is taken.
      wait(1500);

      rerender(
        <Markdown streaming reveal>
          {"New reply "}
        </Markdown>,
      );
      wait(10);
      expect(words(container)).toEqual(["New"]);
    });

    it("renders link overrides while words reveal inside them", () => {
      const { container, rerender } = render(
        <Markdown streaming reveal overrides={overrides}>
          {"See [the docs](https://example.com) now "}
        </Markdown>,
      );
      wait(1000);

      const link = container.querySelector("a");
      expect(link).toHaveAttribute("data-override", "a");
      expect(link).toHaveAttribute("href", "https://example.com");
      expect(link?.querySelector("[data-reveal-offset]")).not.toBeNull();

      rerender(
        <Markdown reveal overrides={overrides}>
          {"See [the docs](https://example.com) now"}
        </Markdown>,
      );
      wait(1000);
      expect(container.querySelector("a")).toHaveAttribute(
        "data-override",
        "a",
      );
      expect(container.querySelector("p span")).toBeNull();
    });

    it("renders finished text without word spans, and starts over when a new stream replaces it", () => {
      const { container, rerender } = render(
        <Markdown reveal>{"Hello there"}</Markdown>,
      );

      expect(container.querySelector("p span")).toBeNull();
      expect(container).toHaveTextContent("Hello there");

      rerender(
        <Markdown streaming reveal>
          {""}
        </Markdown>,
      );
      rerender(
        <Markdown streaming reveal>
          {"Hello again "}
        </Markdown>,
      );
      wait(130);
      expect(words(container)).toEqual(["Hello"]);

      rerender(<Markdown reveal>{"Hello again"}</Markdown>);
      wait(1000);
      expect(container).toHaveTextContent("Hello again");
      expect(container.querySelector("p span")).toBeNull();

      rerender(
        <Markdown streaming reveal>
          {"New one "}
        </Markdown>,
      );
      wait(130);
      expect(words(container)).toEqual(["New"]);
    });
  });

  describe("tables and code blocks", () => {
    const table = "| Name | Count |\n| --- | ---: |\n| a | 1 |\n| b | 22 |";

    const both = `${table}\n\n\`\`\`ts\nconst a = 1;\n\`\`\``;

    /** The table's scroller and the code block: focusable, named groups, not landmarks. */
    const expectFocusableGroups = () => {
      expect(screen.queryByRole("region")).toBeNull();
      const scroller = screen.getByRole("group", { name: "Table" });
      expect(scroller).toHaveAttribute("tabindex", "0");
      expect(scroller).toHaveClass(styles["scroller"]!);
      const table = scroller.firstElementChild!;
      expect(table.tagName).toBe("TABLE");
      expect(table).toHaveClass(styles["table"]!);
      expect(table).not.toHaveAttribute("tabindex");

      const pre = screen.getByRole("group", { name: "Code block" });
      expect(pre.tagName).toBe("PRE");
      expect(pre).toHaveAttribute("tabindex", "0");
      expect(pre).toHaveClass(styles["pre"]!);
    };

    it("wraps a table in a focusable scroller and makes a code block focusable", () => {
      render(<Markdown>{both}</Markdown>);

      expectFocusableGroups();
    });

    it("does the same with reveal on", () => {
      render(<Markdown reveal>{both}</Markdown>);

      expectFocusableGroups();
    });

    it("keeps a column's alignment from the divider row", () => {
      const { container } = render(<Markdown>{table}</Markdown>);

      const [name, count] = container.querySelectorAll("tbody tr td");
      expect(count).toHaveStyle({ textAlign: "right" });
      expect(name).not.toHaveAttribute("style");
    });

    it("leaves a table in plain Prose alone", () => {
      const { container } = render(
        <Prose>
          <table>
            <tbody>
              <tr>
                <td>a</td>
              </tr>
            </tbody>
          </table>
        </Prose>,
      );

      const el = container.querySelector("table")!;
      expect(el).not.toHaveClass(styles["table"]!);
      expect(el.parentElement).not.toHaveClass(styles["scroller"]!);
      expect(screen.queryByRole("group")).toBeNull();
    });

    it("keeps the link and image overrides alongside them", () => {
      const { container } = render(
        <Markdown overrides={overrides}>
          {`${table}\n\n[the docs](https://example.com) ![a cat](https://example.com/cat.png)`}
        </Markdown>,
      );

      expect(screen.getByRole("group", { name: "Table" })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "the docs" })).toHaveAttribute(
        "data-override",
        "a",
      );
      expect(container.querySelector("img")).toHaveAttribute(
        "data-override",
        "img",
      );
    });
  });

  describe("overrides", () => {
    it("renders links and images with the given components", () => {
      const { container } = render(
        <Markdown overrides={overrides}>
          {
            "See [the docs](https://example.com) ![a cat](https://example.com/cat.png)"
          }
        </Markdown>,
      );

      const link = screen.getByRole("link", { name: "the docs" });
      expect(link).toHaveAttribute("data-override", "a");
      expect(link).toHaveAttribute("href", "https://example.com");
      const img = container.querySelector("img");
      expect(img).toHaveAttribute("data-override", "img");
      expect(img).toHaveAttribute("src", "https://example.com/cat.png");
      expect(img).toHaveAttribute("alt", "a cat");
    });

    it("applies to autolinks and reference links too", () => {
      const { container } = render(
        <Markdown overrides={overrides}>
          {"<https://a.example>, see https://x.example now, [ref][r] and Hi[^1]\n\n" +
            "[r]: https://b.example\n\n[^1]: the note"}
        </Markdown>,
      );

      const links = container.querySelectorAll("a");
      expect(links).toHaveLength(4);
      for (const link of links) {
        expect(link).toHaveAttribute("data-override", "a");
      }
    });

    it.each([
      ["javascript: link", "[x](javascript:alert(1))", "a", "href"],
      ["uppercase JAVASCRIPT: link", "[x](JAVASCRIPT:alert(1))", "a", "href"],
      ["entity-encoded link", "[x](&#106;avascript:alert(1))", "a", "href"],
      ["vbscript: link", "[x](vbscript:msgbox(1))", "a", "href"],
      ["data: link", "[x](data:text/html,hi)", "a", "href"],
      ["reference link", "[x][r]\n\n[r]: javascript:alert(1)", "a", "href"],
      ["javascript: image", "![x](javascript:alert(1))", "img", "src"],
      ["non-image data: image", "![x](data:text/html,hi)", "img", "src"],
      ["tab-entity image", "![x](java&#9;script:alert(1))", "img", "src"],
      ["newline-entity image", "![x](java&#10;script:alert(1))", "img", "src"],
      [
        "reference image",
        "![x][r]\n\n[r]: java&#9;script:alert(1)",
        "img",
        "src",
      ],
      ["tab-entity link", "[x](java&#9;script:alert(1))", "a", "href"],
    ])(
      "still sanitizes a %s before the override sees it",
      (_name, markdown, tag, attribute) => {
        const seen: (string | undefined)[] = [];
        const spy: MarkdownOverrides = {
          a: (props) => {
            seen.push(props.href);
            return <a {...props} />;
          },
          img: (props) => {
            seen.push(props.src);
            return <img {...props} />;
          },
        };
        const { container } = render(
          <Markdown overrides={spy}>{markdown}</Markdown>,
        );

        expect(seen).toEqual([undefined]);
        expect(container.querySelector(tag)).not.toHaveAttribute(attribute);
      },
    );

    it("ignores keys other than a and img", () => {
      const wide = {
        ...overrides,
        h1: () => <h1 data-override="h1" />,
      } as MarkdownOverrides;
      const { container } = render(
        <Markdown overrides={wide}>{"# Title"}</Markdown>,
      );

      expect(container.querySelector("h1")).not.toHaveAttribute(
        "data-override",
      );
      expect(container.querySelector("h1")).toHaveTextContent("Title");
    });

    it("leaves every other element to Prose", () => {
      const { container } = render(
        <Markdown overrides={overrides}>{"# Title\n\n**bold**"}</Markdown>,
      );

      expect(container.querySelector("[data-override]")).toBeNull();
      expect(container.querySelector("h1")).toHaveTextContent("Title");
      expect(container.querySelector("strong")).toHaveTextContent("bold");
    });
  });

  describe("codeBlock override", () => {
    const Code: NonNullable<MarkdownOverrides["codeBlock"]> = ({
      code,
      language,
    }) => (
      <div data-override="codeBlock" data-language={language ?? "none"}>
        {code}
      </div>
    );
    const codeOverrides: MarkdownOverrides = { codeBlock: Code };

    it("renders a fenced block with the component, given its text and language", () => {
      const seen: unknown[] = [];
      const Spy: NonNullable<MarkdownOverrides["codeBlock"]> = (props) => {
        seen.push(props);
        return <Code {...props} />;
      };
      const { container } = render(
        <Markdown overrides={{ codeBlock: Spy }}>
          {"Intro\n\n```ts\nconst a = 1;\nconst b = 2;\n```\n\nOutro"}
        </Markdown>,
      );

      expect(seen).toEqual([
        { code: "const a = 1;\nconst b = 2;", language: "ts" },
      ]);
      expect(container.querySelector("pre")).toBeNull();
      const tags = Array.from(container.firstElementChild!.children).map(
        (el) => el.tagName,
      );
      expect(tags).toEqual(["P", "DIV", "P"]);
    });

    it("takes the language from the first word of the info string", () => {
      const { container } = render(
        <Markdown overrides={codeOverrides}>
          {"```tsx title=app.tsx\n<App />\n```"}
        </Markdown>,
      );

      expect(container.querySelector("[data-override]")).toHaveAttribute(
        "data-language",
        "tsx",
      );
    });

    it("passes no language when the fence has no info string", () => {
      const seen: unknown[] = [];
      const Spy: NonNullable<MarkdownOverrides["codeBlock"]> = (props) => {
        seen.push(props);
        return null;
      };
      render(
        <Markdown overrides={{ codeBlock: Spy }}>{"```\nplain\n```"}</Markdown>,
      );

      expect(seen).toEqual([{ code: "plain", language: undefined }]);
    });

    it("passes raw HTML inside a fence as text", () => {
      const html = '<img src="x" onerror="alert(1)"><script>alert(1)</script>';
      const seen: unknown[] = [];
      const Spy: NonNullable<MarkdownOverrides["codeBlock"]> = (props) => {
        seen.push(props.code);
        return <Code {...props} />;
      };
      const { container } = render(
        <Markdown overrides={{ codeBlock: Spy }}>
          {`\`\`\`html\n${html}\n\`\`\``}
        </Markdown>,
      );

      expect(seen).toEqual([html]);
      expect(container.querySelector("img, script")).toBeNull();
      expect(container.querySelector("[data-override]")).toHaveTextContent(
        html,
      );
    });

    it("leaves inline code to Prose", () => {
      const { container } = render(
        <Markdown overrides={codeOverrides}>{"Run `pnpm build` now"}</Markdown>,
      );

      expect(container.querySelector("[data-override]")).toBeNull();
      expect(container.querySelector("p > code")).toHaveTextContent(
        "pnpm build",
      );
    });

    it("renders the same markup as before without it", () => {
      const markup = (props?: MarkdownOverrides) =>
        render(
          <Markdown overrides={props}>
            {"Intro\n\n```ts\nconst a = 1;\n```"}
          </Markdown>,
        ).container.innerHTML;

      const plain = markup();
      expect(plain).toContain(
        `<pre tabindex="0" role="group" aria-label="Code block" class="${styles["pre"]}"><code class="language-ts lang-ts">const a = 1;</code></pre>`,
      );
      expect(markup(overrides)).toBe(plain);
    });

    it("keeps one instance while an unfinished fence streams in, from its first line", () => {
      let mounts = 0;
      const codes: string[] = [];
      const Counted: NonNullable<MarkdownOverrides["codeBlock"]> = ({
        code,
      }) => {
        useEffect(() => {
          mounts++;
        }, []);
        codes.push(code);
        return <pre data-override="codeBlock">{code}</pre>;
      };
      const counted: MarkdownOverrides = { codeBlock: Counted };

      const lines = Array.from(
        { length: 40 },
        (_, i) => `const value${i} = ${i};`,
      );
      const body = lines.join("\n");
      const prefix = "Here is the code:\n\n```ts\n";
      const head = `${prefix}${lines[0]}`;
      // 400 chunks of the body, after the fence and its first line have arrived.
      const rest = body.slice(lines[0].length);
      const size = Math.ceil(rest.length / 400);
      const chunks = Array.from({ length: 400 }, (_, i) =>
        rest.slice(i * size, (i + 1) * size),
      );

      let text = head;
      const { container, rerender } = render(
        <Markdown streaming overrides={counted}>
          {text}
        </Markdown>,
      );
      expect(container.querySelector("[data-override]")).toHaveTextContent(
        lines[0],
      );

      for (const chunk of chunks) {
        text += chunk;
        rerender(
          <Markdown streaming overrides={counted}>
            {text}
          </Markdown>,
        );
      }
      rerender(
        <Markdown streaming={false} overrides={counted}>
          {`${text}\n\`\`\`\n`}
        </Markdown>,
      );

      expect(mounts).toBe(1);
      expect(codes.at(-1)).toBe(body);
      expect(container.querySelector("pre > code")).toBeNull();
    });

    it("holds back a closing fence's backticks while they stream in", () => {
      const codes: string[] = [];
      const Spy: NonNullable<MarkdownOverrides["codeBlock"]> = (props) => {
        codes.push(props.code);
        return null;
      };
      const code = (text: string, streaming = true) => {
        codes.length = 0;
        render(
          <Markdown streaming={streaming} overrides={{ codeBlock: Spy }}>
            {text}
          </Markdown>,
        ).unmount();
        return codes.at(-1)?.replace(/\n$/, "");
      };

      for (const tail of ["\n`", "\n``", "\n```"]) {
        expect(code(`Intro\n\n\`\`\`ts\nconst a = 1;${tail}`)).toBe(
          "const a = 1;",
        );
      }
      // In a list item and a quote too, behind their indent and marker.
      expect(code("- Step\n\n  ```ts\n  const a = 1;\n  ``")).toBe(
        "const a = 1;",
      );
      expect(code("> ```ts\n> const a = 1;\n> `")).toBe("const a = 1;");
      // A tilde fence, and a run with a space or tab after it.
      expect(code("~~~ts\nconst a = 1;\n~~")).toBe("const a = 1;");
      expect(code("```ts\nconst a = 1;\n`` ")).toBe("const a = 1;");
      expect(code("```ts\nconst a = 1;\n`\t")).toBe("const a = 1;");
      // A fence whose only line so far is the backticks shows no code yet.
      expect(code("```ts\n``")).toBe("");
      // A line that goes on past the backticks is code, as is one the stream
      // has finished.
      expect(code("```ts\nconst s = `\nhi\n`;")).toBe("const s = `\nhi\n`;");
      expect(code("```md\n``", false)).toBe("``");
    });

    it.each([
      ["a blank line", "> ```ts\n> a\n>\n> ```\n"],
      ["a blank line with a trailing space", "> ```ts\n> a\n> \n> ```\n"],
      ["blank lines between code", "> ```ts\n> a\n>\n>\n> b\n> ```\n"],
      ["a nested quote", "> > ```ts\n> > a\n> >\n> > ```\n"],
      ["a quote in a list", "- > ```ts\n  > a\n  >\n  > ```\n"],
      ["no language", "> ```\n> a\n> ```\n"],
      ["a line of tildes", "> ```ts\n> a\n> ~~~\n> b\n> ```\n"],
      ["quoted text after it", "> ```ts\n> a\n> ```\n> b\n"],
      ["a quote after an unquoted block", "```ts\na\n```\n> b\n"],
      ["unquoted code with its own >", "```tsx\n<A\n  b\n  >\n  c\n```\n"],
    ])(
      "never shrinks or drops a block as it streams in, with %s",
      (_, source) => {
        const codes: string[] = [];
        const Spy: NonNullable<MarkdownOverrides["codeBlock"]> = (props) => {
          codes.push(props.code);
          return null;
        };
        // CodeBlock leaves out one trailing newline, so the count does too.
        const lines = Array.from(source, (_char, index) => {
          codes.length = 0;
          render(
            <Markdown streaming overrides={{ codeBlock: Spy }}>
              {source.slice(0, index + 1)}
            </Markdown>,
          ).unmount();
          return codes.at(-1)?.replace(/\n$/, "").split("\n").length ?? 0;
        });

        expect(lines).toEqual([...lines].sort((x, y) => x - y));
        expect(lines.at(-1)).toBeGreaterThan(0);
      },
    );

    it("leaves a closed block whole when the source ends on a run that matches its last line", () => {
      const codes: string[] = [];
      const Spy: NonNullable<MarkdownOverrides["codeBlock"]> = (props) => {
        codes.push(props.code);
        return null;
      };
      // A closed js block ending in a template literal's closing backtick,
      // then prose whose last line so far is a lone backtick.
      const closed = "const s = `\nhi\n`";
      render(
        <Markdown streaming overrides={{ codeBlock: Spy }}>
          {`\`\`\`js\n${closed}\n\`\`\`\n\nThen\n\``}
        </Markdown>,
      );

      expect(codes).toEqual([closed]);
    });

    describe("with reveal", () => {
      const wait = (ms: number) => {
        for (let t = 0; t < ms; t += 10) act(() => vi.advanceTimersByTime(10));
      };

      beforeEach(() => {
        vi.useFakeTimers({
          toFake: ["setTimeout", "clearTimeout", "performance"],
        });
      });

      afterEach(() => {
        vi.useRealTimers();
      });

      it("skips the block, so later words keep their offsets", () => {
        const text = "Before\n\n```ts\nconst a = 1;\n```\n\nafter ";
        const offsetOfAfter = (props?: MarkdownOverrides) => {
          const { container, unmount } = render(
            <Markdown streaming reveal overrides={props}>
              {text}
            </Markdown>,
          );
          wait(1000);
          const after = Array.from(
            container.querySelectorAll<HTMLElement>("[data-reveal-offset]"),
          ).find((el) => el.textContent?.trim() === "after");
          const code = container.querySelector(
            props ? "[data-override]" : "pre",
          );
          const result = {
            offset: after?.dataset.revealOffset,
            codeSpans: code?.querySelectorAll("span").length,
            code: code?.textContent,
          };
          unmount();
          return result;
        };

        const plain = offsetOfAfter();
        const custom = offsetOfAfter(codeOverrides);
        expect(plain.offset).toBeDefined();
        expect(custom).toEqual({ ...plain, code: "const a = 1;" });
        expect(custom.codeSpans).toBe(0);
      });

      it("keeps one instance across a 400-chunk stream", () => {
        let mounts = 0;
        const Counted: NonNullable<MarkdownOverrides["codeBlock"]> = ({
          code,
        }) => {
          useEffect(() => {
            mounts++;
          }, []);
          return <pre data-override="codeBlock">{code}</pre>;
        };
        const counted: MarkdownOverrides = { codeBlock: Counted };

        const body = Array.from(
          { length: 40 },
          (_, i) => `const value${i} = ${i};`,
        ).join("\n");
        const source = `Some words first.\n\n\`\`\`ts\n${body}\n\`\`\`\n\nAnd after.`;
        const size = Math.ceil(source.length / 400);

        const { container, rerender } = render(
          <Markdown streaming reveal overrides={counted}>
            {""}
          </Markdown>,
        );
        for (let i = 1; i <= 400; i++) {
          rerender(
            <Markdown streaming reveal overrides={counted}>
              {source.slice(0, i * size)}
            </Markdown>,
          );
          wait(10);
        }
        rerender(
          <Markdown streaming={false} reveal overrides={counted}>
            {source}
          </Markdown>,
        );
        wait(3000);

        expect(mounts).toBe(1);
        expect(container.querySelector("[data-override]")).toHaveTextContent(
          body.split("\n").at(-1)!,
        );
        expect(container.querySelector("[data-reveal-offset]")).toBeNull();
      });
    });
  });

  it("renders a javascript: link as an anchor without the href", () => {
    render(<Markdown>{"[x](javascript:alert(1))"}</Markdown>);

    const link = screen.getByText("x");
    expect(link.tagName).toBe("A");
    expect(link.getAttribute("href") ?? "").not.toMatch(/javascript:/i);
  });

  it("renders raw HTML as text", () => {
    const { container } = render(
      <Markdown>
        {'Go <meta http-equiv="refresh" content="0;url=https://evil.example">'}
      </Markdown>,
    );

    expect(container.querySelector("meta")).toBeNull();
    expect(container.textContent).toContain('<meta http-equiv="refresh"');
  });

  it("drops inline event handlers", () => {
    const { container } = render(
      <Markdown>
        {
          '<img src="x" onerror="alert(1)"> and <a href="https://a" onclick="alert(1)">a</a>'
        }
      </Markdown>,
    );

    expect(container.querySelector("[onerror], [onclick]")).toBeNull();
  });

  it("passes Prose props through", () => {
    const ref = { current: null as HTMLDivElement | null };
    const { container } = render(
      <Markdown
        p={4}
        className="custom"
        style={{ color: "red" }}
        data-testid="md"
        ref={ref}
        render={<article />}
      >
        Hello
      </Markdown>,
    );

    const root = container.firstElementChild!;
    expect(root.tagName).toBe("ARTICLE");
    expect(root).toHaveAttribute("data-ui-p", "4");
    expect(root).toHaveClass("custom");
    expect(root).toHaveStyle({ color: "red" });
    expect(root).toHaveAttribute("data-testid", "md");
    expect(ref.current).toBe(root);
  });

  it("renders the examples", () => {
    render(<Examples.Basic />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Streaming markdown" }),
    ).toBeInTheDocument();

    expect(() => render(<Examples.Streaming />)).not.toThrow();
    expect(() => render(<Examples.StreamingReveal />)).not.toThrow();

    const { container: tables } = render(<Examples.Tables />);
    expect(tables.querySelectorAll("table")).toHaveLength(2);

    render(<Examples.ExternalLinks />);
    expect(screen.getByRole("link", { name: "the docs" })).toHaveAttribute(
      "target",
      "_blank",
    );
  });
});
