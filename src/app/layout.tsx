import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import Tracking from "@/components/Tracking";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.toontoneplay.com"),
  title: "ToonTonePlay - Cartoon Color Memory Game",
  description: "Choose a toon style, practice HSB tuning, and match character colors from memory.",
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_AHREFS_ANALYTICS_ID
      ? { "ahrefs-site-verification": process.env.NEXT_PUBLIC_AHREFS_ANALYTICS_ID }
      : undefined,
  },
  openGraph: {
    title: "Play Toon Tone by Memory",
    description: "Pick a style. Tune colors. Beat the flashcard challenge.",
    url: "https://www.toontoneplay.com",
    siteName: "ToonTonePlay",
    images: [{ url: "/og-default.png", width: 1200, height: 630 }],
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-zinc-950 text-zinc-100 antialiased">
        <Tracking />
        <header className="border-b border-zinc-800 bg-zinc-950/90">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <Link href="/" className="text-lg font-bold">ToonTonePlay</Link>
            <nav className="flex gap-4 text-sm text-zinc-300">
              <Link href="/play">Play</Link>
              <Link href="/practice">Practice</Link>
              <Link href="/flashcards">Flashcards</Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="mt-16 border-t border-zinc-800 py-8 text-sm text-zinc-400">
          <div className="mx-auto flex max-w-6xl flex-wrap gap-4 px-4">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-of-service">Terms of Service</Link>
            <Link href="/cookie-policy">Cookie Policy</Link>
            <span>Contact: ceeyo887@gmail.com</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
