import type { Metadata } from "next";
import Link from "next/link";
import { Bricolage_Grotesque, Literata } from "next/font/google";
import { profile } from "@/content/profile";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const literata = Literata({ variable: "--font-literata", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: `${profile.name}, ${profile.title.toLowerCase()}`, template: `%s | ${profile.name}` },
  description: profile.intro,
  openGraph: {
    type: "website",
    siteName: profile.name,
    title: `${profile.name}, ${profile.title.toLowerCase()}`,
    description: profile.intro,
    url: "/",
    locale: "en_IE",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} ${literata.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:m-4 focus:bg-sheet focus:p-2">
          Skip to content
        </a>
        <header className="mx-auto flex w-full max-w-5xl flex-wrap items-baseline justify-between gap-x-8 gap-y-2 px-5 pt-6 pb-2">
          <Link href="/" className="font-display text-lg font-semibold">
            Hossein Amirkhalili
          </Link>
          <nav aria-label="Main">
            <ul className="flex gap-5 text-[0.95rem]">
              <li><Link href="/#work" className="hover:text-link">Work</Link></li>
              <li><Link href="/#about" className="hover:text-link">About</Link></li>
              <li><Link href="/#contact" className="hover:text-link">Contact</Link></li>
            </ul>
          </nav>
        </header>
        <main id="main" className="flex-1">{children}</main>
        <footer className="mx-auto w-full max-w-5xl border-t border-rule px-5 py-8 text-sm text-ink-soft">
          This site is built with Next.js, TypeScript, Tailwind CSS and Supabase.{" "}
          <a href="https://github.com/amihos/portfolio" className="text-link underline underline-offset-2">
            Read the source on GitHub
          </a>
          .
        </footer>
      </body>
    </html>
  );
}
