# Docs shell

The docs app's layout is a copy of the page shell: a sidebar that collapses to icons and can be resized, a header with breadcrumbs, and a page area. One file, `nav.ts`, lists the pages, and the sidebar, the breadcrumbs and the pager are filled from it.

The copy belongs to the docs app. Nothing keeps it in step with the shell it came from, so a fix made there has to be made here too.

## What it is made of

| Path                        | What it does                                                                  | Changed for docs                      |
| --------------------------- | ----------------------------------------------------------------------------- | ------------------------------------- |
| `navigation/`               | The sidebar's own parts and state, and the nav model                          | Three lint fixes, no behaviour        |
| `components/shell/`         | The frame: where the sidebar, header and page sit                             | No                                    |
| `components/sidebar/`       | The docs sidebar, mapped from `nav.ts`                                        | Site name beside the logo, no account |
| `components/header/`        | The top bar, holding the breadcrumbs and the project links                    | No                                    |
| `components/breadcrumbs/`   | The trail from a page's group to the page                                     | No                                    |
| `components/main/`          | The page area                                                                 | No                                    |
| `components/resize-handle/` | The handle on the sidebar's edge, and the script that restores its width      | No                                    |
| `components/docs/`          | What only the docs have: examples, markdown, the pager, the table of contents | Not part of the shell                 |
| `constants.ts`              | The layout's shared spacing, and the site's name                              | Site name and description added       |

## Add a page

1. Add a line to `nav.ts`, in its package's group.
2. Create `app/(components)/{package}/{component}/page.mdx`.
3. For a new group, add its icon to `components/sidebar/sidebar.icons.ts`. The collapsed sidebar shows only icons.

`nav.test.ts` checks the tree's ids and routes.

## How a docs page is laid out

`DocsPage`, in `components/docs/`, wraps every page. It composes the shell's `MainRoot` and `MainContent` rather than `Main`, so the table of contents can sit beside the page in the same scroll track. It passes no title: a page's `<h1>` is the first heading of the markdown it renders. `mdx-components.tsx` applies it to every MDX page, and the home page, the changelog and the not-found page render their own.
