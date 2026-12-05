# App shell

A page layout for a Next.js app: a sidebar, a header with breadcrumbs and a main area. One file, `nav.ts`, lists the pages, and the sidebar and breadcrumbs are filled from it.

The docs app is the working example. There is no installer and no package: to use the shell in another app, copy it.

## What it is made of

| Path                      | What it does                                          |
| ------------------------- | ----------------------------------------------------- |
| `components/shell/`       | The frame: where the sidebar, header and content sit  |
| `components/sidebar/`     | The navigation list, with groups that open and close  |
| `components/header/`      | The top bar, holding the breadcrumbs and your links   |
| `components/breadcrumbs/` | The trail from the home page to the current page      |
| `components/main/`        | The content area                                      |
| `lib/nav.ts`              | The types for `nav.ts` and the helpers that read it   |
| `nav.ts`                  | Your pages. The only file you edit to change the menu |

## Use it in another Next.js app

The app needs the App Router, TypeScript and the `@/*` import alias pointing at its root, and no Tailwind, whose base styles clash with the design system. `npx create-next-app@latest my-app --ts --app --no-src-dir --no-tailwind` makes one.

1. Install the dependencies: `npm install @uiid/design-system @uiid/icons jotai`.
2. Copy the five component folders above from `apps/docs/components/` into your app's `components/`.
3. Copy `apps/docs/lib/nav.ts` into your app's `lib/`.
4. Create `nav.ts` at the root of your app (see below).
5. Replace the contents of `app/globals.css` with `@import "@uiid/design-system/globals.css";`.
6. Wrap your pages with the shell in `app/layout.tsx` (see below).

The copied files are yours. Nothing keeps them in step with this repo, so change them freely.

## nav.ts

```ts
import type { NavEntry } from "@/lib/nav";

export const NAV: NavEntry[] = [
  { label: "Home", href: "/" },
  {
    label: "Guides",
    href: "/guides",
    items: [
      { label: "Getting Started", href: "/guides/getting-started" },
      { label: "Next Steps", href: "/guides/next-steps" },
    ],
  },
];
```

An entry is a page (`label` and `href`) or a group (`label` and `items`, one level deep). A group may have its own `href`, which gives it a page and a breadcrumb.

To add a page, add an entry here and create the route in `app/`. Page names are written in this file and nowhere else.

## app/layout.tsx

```tsx
import "./globals.css";
import { Geist, Geist_Mono } from "next/font/google";

import { Header } from "@/components/header";
import { Main } from "@/components/main";
import { Shell, ShellBody } from "@/components/shell";
import { Sidebar, SidebarScript } from "@/components/sidebar";

// The design system reads its fonts from these two CSS variables.
const sans = Geist({ variable: "--font-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<React.PropsWithChildren>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <SidebarScript />
      </head>
      <ShellBody className={`${sans.variable} ${mono.variable}`}>
        <Shell sidebar={<Sidebar title="My App" />} header={<Header />}>
          <Main>{children}</Main>
        </Shell>
      </ShellBody>
    </html>
  );
}
```

`SidebarScript` restores the sidebar's saved open or closed state before the page paints, so it does not flash. It is an inline script: under a content security policy, pass it the request nonce (`<SidebarScript nonce={nonce} />`) rather than allowing `unsafe-inline`. Links for the header, such as a repository link, go in as `Header`'s children.
