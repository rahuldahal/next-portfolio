import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Haptics } from "@/components/Haptics";
import { ThemeProvider } from "@/lib/theme-context";

const TITLE = "Rahul Dahal · Co-Founder and CTO @ Yukta Applications Pvt. Ltd.";

export const metadata: Metadata = {
  metadataBase: new URL("https://rahuldahal.com.np"),
  title: {
    default: TITLE,
    template: "%s · Rahul Dahal",
  },
  description:
    "Rahul Dahal is co-founder and CTO of Yukta Applications, the company behind YEDU and YAFE. He writes about backend architecture, scalability, and DevOps.",
  authors: [{ name: "Rahul Dahal" }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  openGraph: {
    siteName: "Rahul Dahal",
    type: "website",
    title: TITLE,
    description:
      "Writing, notes, and tools from a software engineer working on JavaScript, scalability, and DevOps.",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description:
      "Writing, notes, and tools from a software engineer working on JavaScript, scalability, and DevOps.",
  },
  alternates: {
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
  other: {
    "theme-color": "#0b1020",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen">
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-foreground"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main" className="min-h-[calc(100vh-3.5rem)]">
            {children}
          </main>
          <SiteFooter />
          <Haptics />
        </ThemeProvider>
      </body>
    </html>
  );
}
