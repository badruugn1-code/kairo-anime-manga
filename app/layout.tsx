import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AKIRA — Anime & Manga",
  description: "Discover anime, read manga, and find your next story. AKIRA — a Japanese-inspired anime and manga destination.",
  applicationName: "AKIRA",
  metadataBase: new URL("https://badruugn1-code.github.io/kairo-anime-manga/"),
  openGraph: {
    title: "AKIRA — Anime & Manga",
    description: "A home for stories beyond imagination.",
    siteName: "AKIRA",
    type: "website"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#10100f"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="mn">
      <body>{children}</body>
    </html>
  );
}