import type { Metadata } from "next";
import { Space_Grotesk, Figtree, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import PageTransition from "@/components/PageTransition";

// ─────────────────────────────────────────────────────────────
// Font loading — technical / developer aesthetic
// ─────────────────────────────────────────────────────────────

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-figtree",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

// ─────────────────────────────────────────────────────────────
// Metadata
// ─────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: {
    template: "%s | Muhammad Talha",
    default: "Muhammad Talha — Software Engineer",
  },
  description:
    "Full-stack engineer focused on backend architecture, data pipelines, and software that communicates its intent. Selected projects.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Muhammad Talha",
  },
};

// ─────────────────────────────────────────────────────────────
// Root layout
// ─────────────────────────────────────────────────────────────

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${figtree.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <NavBar />
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
