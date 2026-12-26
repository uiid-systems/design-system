---
paths:
  - "apps/*/components/**"
  - "apps/*/navigation/**"
  - "apps/*/nav.ts"
---

# UIID recipe structure

A recipe is a set of components that work together: a shell with a sidebar, a header and a main area, for example. It lives in an app, not in a package, and it is built exactly the way package components are built. An app is not a place for looser rules.

Read `.claude/rules/components.md` and `.claude/rules/styling.md` first. They hold the shared rules (file names, `data-slot`, `cx`, spreading props, the inline-style ban) and this rule does not repeat them. What follows is what those rules leave open once more than one component is involved.

The working exemplar is the docs shell: `apps/docs/components/shell/`, `sidebar/`, `header/`, `main/`, `breadcrumbs/`, `page-details/`, `page-footer/` and `resize-handle/`, composed in `apps/docs/app/layout.tsx`. Read it before writing a new recipe. `apps/docs/navigation/` is the one part that does not follow this rule's file layout: it holds the sidebar's own parts and the nav model, copied from the page shell, and is left in the shape it came in. It still holds some types, constants and styles for shell parts the docs do not use.

## One directory per component

Every component is a directory under `apps/{app}/components/`, never a loose `.tsx` file, however small it is today.

```
sidebar/
  index.ts               barrel: no "use client", no hooks
  sidebar.tsx            the composed component
  sidebar.types.ts       every part's props
  sidebar.constants.ts   when it has constants
  sidebar.hooks.ts       when it has state
  sidebar.utils.ts       when it has pure helpers
  sidebar.module.css     when a style prop can't cover it
  subcomponents/
    index.ts
    sidebar-root.tsx     one part per file
    sidebar-item.tsx
```

- Create a file only when there is something to put in it. A component with no parts has no `subcomponents/`.
- `.test.tsx`, `.examples.tsx` and `README.md` are required in `packages/`. In an app, add them only if the app has a test runner or renders examples. Say which ones were skipped and why when reporting the work.
- Files are kebab-case and prefixed with the component's name. Parts are PascalCase with the same prefix: `SidebarItem` in `sidebar-item.tsx`, with `data-slot="sidebar-item"`.

## The composed component and its parts

- The file named for the directory exports the composed component (`Sidebar`), which is what most callers use.
- Its outermost element is a part called `{Name}Root` in `{name}-root.tsx`. The root carries `data-slot="{name}"`.
- Every part is exported, so a caller can compose a different arrangement. Hooks, utils and internals are not exported from the barrel unless something outside the directory needs them.
- Each part sets `data-slot` and `displayName`, merges `className` with `cx`, and spreads its remaining props onto its root.
- A part that wraps a UIID component which already writes the `data-slot` you want does not write it again.

## When a part becomes its own component

Give something its own top-level directory, rather than a file in another component's `subcomponents/`, when any of these is true:

- It has parts of its own, or will. A sidebar has groups, items and a toggle, so it is a component, not a part of the shell.
- It owns state.
- It could be used without its current parent.
- It is expected to grow. A simple route-driven breadcrumb trail still gets `breadcrumbs/`.

If you are unsure, make it a component. Splitting later costs more than a small directory now.

## Every file belongs where it is

This is the check that catches most structural mistakes. For each file, ask what it is responsible for and whether the directory it sits in is responsible for the same thing.

- **Layout components take what they show.** A shell arranges a sidebar, a header and a page. It receives them as props or children and imports none of them. If a layout component imports its contents, or takes a prop only to pass it to one of them, the contents are in the wrong place.
- **Content lives with the content.** Links to a repository, product copy and their constants belong to the component that shows them, not to the layout around it. `ShellLinks` holding GitHub and npm URLs is the mistake this rule exists for. Content that belongs to the app rather than to the recipe lives outside the recipe directories and is passed in: the docs app keeps its GitHub, npm and Storybook links in `apps/docs/components/docs/header-links.tsx`, and its layout passes them to `Header` as children. Page names are the one exception to "with the component that shows them": they live in the nav config, below.
- **Name a directory for what the thing is.** If the best name for a file is `{parent}-{something unrelated to parent}`, it is in the wrong directory.
- **Imports between components run one way.** Draw the arrows before writing the code. A content component may import a layout primitive (a header renders through the shell's bar so the two line up); the layout never imports back. If two components need each other, one of them is holding something that belongs to the other, or to a third.
- **The app's layout or page does the composing.** That is where the shell, sidebar, header and main meet.

When a layout must style something it does not own, such as sliding a sidebar it was handed, it addresses that component by its `data-slot` from its own CSS module, and a comment in the module names the slots it depends on.

## The nav config and imports

- **The nav config is the only source of page names.** It is `nav.ts` at the app root, imported as `@/nav`, and exports the tree as `APP_NAV`. The sidebar's groups and items and the breadcrumb labels all come from it. No recipe file names a page or turns a URL segment into a label. The config belongs to the app; the recipe only reads it. A test of the config's own contents is app code too, and sits beside it as `nav.test.ts`.
- **`navigation/model/` holds the nav's non-component code.** It has the nav types and the pure helpers that resolve the tree and find the active page, and imports nothing but types.
- **A recipe file imports only these:** `react`, `next/*`, `@base-ui/react`, `@tanstack/react-hotkeys`, `@uiid/design-system`, `@uiid/icons`, `@/nav`, `@/constants`, `@/navigation/...`, other recipe directories through `@/components/...`, and relative paths inside its own directory. The root test run resolves `@/` too. The `.utils.ts` files that reach `nav.ts` and `navigation/model` by relative path, with a comment saying why, date from before it did; new files use `@/`. A listed package's own entry points count as that package: `@uiid/design-system/utils`, which `components.md` requires for `cx`. Anything else, such as `@/components/docs` or another icon set, is app content: move it out of the recipe and pass it in as a prop or children.

## State

- State lives in `{name}.hooks.ts`, and that is the only file that imports the state library. Parts take plain props.
- New app-wide state uses a global store (jotai or zustand), not React context. The copied sidebar in `navigation/` is the exception: it keeps its state in its own provider, as it came. So is a single value, such as whether the details panel is open: it may sit in its `.hooks.ts` behind `useSyncExternalStore`, with a comment saying so.
- The component that owns a piece of state also owns its storage keys, its attributes and any script that restores it before paint.
- Put `"use client"` only on the files that need it, and never on a barrel. Keep the composed component a server component when its parts allow it.

## Styling

Follow `.claude/rules/styling.md`. Two points come up in every recipe:

- Layout comes from UIID components and style props. A CSS module is for what no prop covers: scroll tracks, sticky positioning, transforms, hover states. No app loads a utility-class framework, so there are no utility classes to use instead. Do not add one.
- App CSS modules compile in pure mode, so every selector needs a local class. Write `:where(.local)[data-state]` or `.local [data-slot="x"]`, never a bare attribute selector.

## Before calling it done

1. List the directory tree and read it as a stranger would. Does each name say what the thing is?
2. For every file, confirm it belongs to its directory by the rules above.
3. List the imports that cross component directories and confirm none form a cycle.
4. Confirm no loose component files remain beside the directories.
5. Run `pnpm run lint`, `pnpm typecheck` and the app's production build. A recipe that renders in dev can still fail the pure-mode CSS build.
6. Report the tree, any convention you chose not to follow, and anything you were unsure about. If a placement was a judgment call, raise it rather than deciding silently.
