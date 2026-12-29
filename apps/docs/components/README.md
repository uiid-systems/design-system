# Docs shell

The docs app's layout started as a copy of the page shell: a sidebar that collapses to icons and can be resized, a header with breadcrumbs, a page area, a details panel and a sticky footer. One file, `nav.ts`, lists the pages, and the sidebar, the breadcrumbs and the pager are filled from it.

The copy belongs to the docs app and is free to differ from the shell it came from. Nothing keeps the two in step, so a fix made in one has to be made in the other by hand.

## What it is made of

| Path                        | What it does                                                                                          | Changed for docs                                                                                                                                                                                                    |
| --------------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `navigation/`               | The sidebar's own parts and state, and the nav model                                                  | A focus ring on the collapsed sidebar's flyout rows, a mark for the current page in forced colours, three lint fixes, and a sidebar that lies over the page in a narrow window, opened from `SidebarOverlayTrigger` |
| `components/shell/`         | The frame: where the sidebar, header and page sit                                                     | A details panel nobody opened stays closed on a narrow page, an open one lies over it behind a scrim, and the skip link goes to whichever panel lies over the page                                                  |
| `components/sidebar/`       | The docs sidebar, mapped from `nav.ts`                                                                | Site name beside the logo, no account menu, every group open, the docs' own row styles, no `[` and `]` shortcuts                                                                                                    |
| `components/header/`        | The top bar, holding the breadcrumbs and the project links                                            | No                                                                                                                                                                                                                  |
| `components/breadcrumbs/`   | The trail from the home page to the current page                                                      | Home first, no crumb for a group, and one line that ends in an ellipsis                                                                                                                                             |
| `components/main/`          | The page area                                                                                         | No                                                                                                                                                                                                                  |
| `components/page-details/`  | The panel on the right. Holds the table of contents on a narrow window, and nothing yet on a wide one | Open by default where there is room, closes when a link in it is followed or a page arrives while it lies over the page, and keeps focus on something visible                                                       |
| `components/page-banner/`   | The strip under the header, which holds the pager                                                     | Added to the docs from the page shell; it takes links as well as text                                                                                                                                               |
| `components/page-footer/`   | The sticky bar under the page. No docs page renders one                                               | No                                                                                                                                                                                                                  |
| `components/resize-handle/` | The handle on a panel's edge, and the script that restores saved widths                               | A focus mark in forced colours                                                                                                                                                                                      |
| `components/docs/`          | What only the docs have: the component page, examples, the pager, the table of contents               | Not part of the shell                                                                                                                                                                                               |
| `constants.ts`              | The layout's shared spacing, and the site's name                                                      | Site name and description added                                                                                                                                                                                     |

## Add a page

1. Add a line to `nav.ts`, in its package's group.
2. Create `app/(components)/{package}/{component}/page.tsx`. It renders `ComponentPage` with the component's path and its examples module; copy any other page.
3. For a new group, add its icon to `components/sidebar/sidebar.icons.ts`. The collapsed sidebar shows only icons, so the typecheck fails without one.
4. Link the component's README in the Components table of `content/home.md`; `component-readme.test.ts` fails without it.

`nav.test.ts` checks the tree's ids and routes, that the nav and the `app/` folder name the same pages, the breadcrumb trail and the pager's order. The other tests beside it cover the README parser, the details panel's open state and the resize helpers. The root test run collects every `*.test.ts` and `*.test.tsx` file in the app, so a test can sit beside what it covers.

## How a docs page is laid out

A component's page is its `README.md`, and nothing else. `ComponentPage`, in `components/docs/`, reads the README and renders it with the design system's `Markdown`. Where the README has a line that is only `<!-- example: Name -->`, the live example of that name goes in, with its source. A marker that names no export fails the build. A link to another component's README becomes a link to that component's page. The shape every README follows is in `.claude/rules/components.md`.

`DocsPage` wraps every page except the not-found page, which uses the shell's `Main`. It renders three siblings the shell lays out: the details panel, the pager in the page banner, and the page. The table of contents sits beside the page, in the same scroll track, as the main area's aside. Under 90rem the aside hides and the list shows in the details panel, which is empty on a wider window for now. It passes no title: a page's `<h1>` is the first heading of the markdown it renders. `MarkdownPage` renders it around one markdown file: `ComponentPage` hands it a component's README, and the home page hands it `content/home.md`, the getting-started page. The changelog renders `DocsPage` itself.

The table of contents is built on the server, so the list is in the page's HTML from the first paint. `parseReadme`, in `packages/config/scripts/component-readme.ts`, lists the README's `##` and `###` headings with the ids `Markdown` gives them, and `component-readme.test.ts` covers it. A page with no sections, such as the changelog, gets no panel and no toggle in the header.

Code is highlighted on the server, so a page loads no highlighter. `components/docs/example.bundle.test.ts` checks that in the built site. A plain `pnpm test:run` skips it, since the build on disk may be older than the source. To run it, build first: `pnpm run build --filter=docs && DOCS_BUNDLE_TEST=1 pnpm test:run example.bundle`.

## The docs as markdown

`packages/config/scripts/emit-component-docs.ts` runs before `next dev` and `next build`, and writes the docs into `public/` for language models and coding agents: a `.md` file beside each page (`/buttons/button.md`), with each example marker replaced by that example's source, plus `/llms.txt`, an index with one line a page, and `/llms-full.txt`, every page in one file. The files are generated, so git ignores them. The same script writes the `docs/` folder that `@uiid/design-system` publishes. `readmeAsMarkdown`, in `packages/config/scripts/component-readme.ts`, does the work and is covered by `component-readme.test.ts`.

## Known gaps

- Some of the copied shell is unused here: the global banner and its announcer in `components/shell/`, page panels in the sidebar, and the account menu and workspace switcher's types and styles in `navigation/`. They are left in so the copy stays easy to compare with the shell.
- Resizing a panel needs a drag or the keyboard. A pointer that can't drag can only reset the width, with a double-click.
- The sidebar's collapsed state and its open groups are not saved, so a reload brings back the expanded sidebar with every group open. Only widths are saved.
- Some live examples are wider than a 320px page and are clipped there.
