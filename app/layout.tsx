import type { Metadata } from "next";
import { Amiri, Cairo } from "next/font/google";
import { getConfig } from "@/lib/db";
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
    "Site officiel de Zeineb Cherif (زينب الشريف), soprano tunisienne. Clips, discographie, plateformes de streaming et contact.",
  openGraph: {
    title: "Zeineb Cherif | زينب الشريف",
    description:
      "Site officiel de Zeineb Cherif, soprano tunisienne — clips, musique et contact.",
    images: ["/artist.jpg"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { theme } = await getConfig();
  return (
    <html lang="fr" data-theme={theme}>
      <body className={`${cairo.variable} ${amiri.variable} font-[family-name:var(--font-cairo)] antialiased`}>
        {children}
      </body>
    </html>
  );
}
