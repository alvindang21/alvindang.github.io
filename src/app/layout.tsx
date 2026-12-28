import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { ThemeProvider } from "@/components/theme-provider";
import { posts } from "@/data/posts";
import { projects } from "@/data/projects";
import "./globals.css";

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

const description =
  "Alvin Dang lives in Toronto, works in marketing and makes small software.";

export const metadata: Metadata = {
  metadataBase: new URL("https://alvindang.com"),
  title: { default: "Alvin Dang", template: "%s · Alvin Dang" },
  description,
  icons: { icon: "/favicon.svg" },
  openGraph: {
    description,
    siteName: "Alvin Dang",
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary" },
};

const links = [
  { href: "/about", label: "About" },
  ...(posts.length > 0 ? [{ href: "/writing", label: "Writing" }] : []),
  ...(projects.length > 0 ? [{ href: "/projects", label: "Projects" }] : []),
];

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={hanken.variable}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="mx-auto max-w-[688px] px-6 pt-12 pb-12 sm:pt-32">
            <header className="mb-14 sm:mb-[72px] sm:flex sm:items-center sm:justify-between">
              <Link href="/" className="font-[560]">
                Alvin Dang
              </Link>
              <SiteNav links={links} />
            </header>
            <main>{children}</main>
            <SiteFooter />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
