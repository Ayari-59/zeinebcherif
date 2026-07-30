import type { Metadata } from "next";
import { Amiri, Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["latin", "arabic"],
  variable: "--font-cairo",
});

const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri",
});

export const metadata: Metadata = {
  title: "Zeineb Cherif | زينب الشريف — Chanteuse tunisienne",
  description:
    "Site officiel de Zeineb Cherif (زينب الشريف), chanteuse tunisienne. Clips, discographie, plateformes de streaming et contact.",
  openGraph: {
    title: "Zeineb Cherif | زينب الشريف",
    description:
      "Site officiel de Zeineb Cherif, chanteuse tunisienne — clips, musique et contact.",
    images: ["/artist.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className={`${cairo.variable} ${amiri.variable} font-[family-name:var(--font-cairo)] antialiased`}>
        {children}
      </body>
    </html>
  );
}
