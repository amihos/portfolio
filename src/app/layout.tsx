import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/content/profile";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: `${profile.name} · ${profile.title}`, template: `%s · ${profile.name}` },
  description: profile.intro,
  openGraph: {
    type: "website",
    siteName: profile.name,
    title: `${profile.name} · ${profile.title}`,
    description: profile.intro,
    url: "/",
    locale: "en_IE",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:m-4 focus:rounded focus:bg-white focus:p-2">
          Skip to content
        </a>
        <header className="sticky top-0 z-10 border-b border-zinc-200/70 bg-stone-50/85 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/85">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3 text-sm">
            <Link href="/" className="font-semibold text-zinc-900 dark:text-white">
              {profile.name}
            </Link>
            <ul className="flex gap-5">
              <li><Link href="/#projects" className="hover:text-teal-700">Projects</Link></li>
              <li><Link href="/#about" className="hover:text-teal-700">About</Link></li>
              <li><Link href="/#contact" className="hover:text-teal-700">Contact</Link></li>
            </ul>
          </nav>
        </header>
        <main id="main" className="flex-1">{children}</main>
        <footer className="border-t border-zinc-200 py-8 text-center text-sm text-zinc-500 dark:border-zinc-800">
          Built with Next.js, TypeScript, Tailwind CSS and Supabase.{" "}
          <a href="https://github.com/amihos/portfolio" className="underline hover:text-teal-700">
            Source on GitHub
          </a>
        </footer>
      </body>
    </html>
  );
}
