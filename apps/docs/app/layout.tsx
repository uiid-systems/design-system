import "./globals.css";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { HeaderLinks, HeaderSeparator } from "@/components/docs";
import { Header, HeaderGroup } from "@/components/header";
import {
  PAGE_DETAILS_WIDTH,
  PageDetailsToggle,
} from "@/components/page-details";
import { WidthScript } from "@/components/resize-handle";
import { ShellBody, ShellPage } from "@/components/shell";
import { Sidebar, SidebarProvider } from "@/components/sidebar";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/constants";
import { APP_PANELS } from "@/nav";
import {
  SIDEBAR_WIDTH,
  SidebarInset,
  SidebarOverlayTrigger,
} from "@/navigation/sidebar";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: SITE_TITLE, template: `%s · ${SITE_TITLE}` },
  description: SITE_DESCRIPTION,
};

/** Each page renders its own `Main` and the optional parts around it. */
export default function RootLayout({
  children,
}: Readonly<React.PropsWithChildren>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <WidthScript widths={[SIDEBAR_WIDTH, PAGE_DETAILS_WIDTH]} />
      </head>
      <ShellBody className={`${geistSans.variable} ${geistMono.variable}`}>
        <SidebarProvider panels={APP_PANELS}>
          <Sidebar panels={APP_PANELS} title={SITE_TITLE} />
          <SidebarInset>
            <ShellPage>
              <Header>
                {/* A page outside the nav has no trail. The group keeps the links at the far end, and gives way to them. */}
                <HeaderGroup ay="center" minw={0}>
                  {/* CSS shows it only in a narrow window, where the sidebar is out of sight. */}
                  <SidebarOverlayTrigger />
                  <Breadcrumbs panels={APP_PANELS} />
                </HeaderGroup>
                <HeaderGroup flex="none">
                  <HeaderLinks />
                  {/* CSS hides the toggle, and the separator before it, on a page with no details panel. */}
                  <HeaderSeparator />
                  <PageDetailsToggle tooltip="Page details" />
                </HeaderGroup>
              </Header>
              {children}
            </ShellPage>
          </SidebarInset>
        </SidebarProvider>
      </ShellBody>
    </html>
  );
}
