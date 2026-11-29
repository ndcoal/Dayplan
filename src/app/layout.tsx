import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import { siteUrl } from "@/lib/site";
import { ThemeInitScript } from "@/components/layout/ThemeInitScript";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BottomNav } from "@/components/layout/BottomNav";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DayWise — Everyday tools, all in one place",
    template: "%s · DayWise",
  },
  description:
    "Free everyday calculators, converters, date tools, notes and planning tools that run in your browser. No account required.",
  applicationName: "DayWise",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "DayWise", statusBarStyle: "default" },
  openGraph: {
    type: "website",
    siteName: "DayWise",
    title: "DayWise — Everyday tools, all in one place",
    description:
      "Calculate, convert, plan and stay focused with simple tools that are ready whenever you need them.",
    url: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#164e49" },
    { media: "(prefers-color-scheme: dark)", color: "#101a19" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <ThemeInitScript />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div className="shell pb-24 sm:pb-8">
          <SiteHeader />
          <main id="main" className="mt-12 flex-1">
            {children}
          </main>
          <SiteFooter />
        </div>
        <BottomNav />
        <noscript>
          <div className="shell">
            <p className="banner">
              DayWise works best with JavaScript enabled. Calculators and tools need JavaScript to run;
              you can still read this page.
            </p>
            <Link href="/about">Learn more about DayWise</Link>
          </div>
        </noscript>
      </body>
    </html>
  );
}
