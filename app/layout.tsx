import type { Metadata } from "next";
import { playfair, dmSans } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Studio KT — Sites pour coiffeurs",
  description:
    "Studio KT crée des sites vitrines performants pour les salons de coiffure. Design sur-mesure, SEO local, résultats garantis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${playfair.variable} ${dmSans.variable}`}>
      <head>
        <link rel="alternate" hrefLang="fr" href="https://studiokt.fr" />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
