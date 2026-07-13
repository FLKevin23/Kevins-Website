import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { LanguageProvider } from "@/lib/LanguageContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kevinmeier.li"),
  title: "Kevin Meier — Web, Sichtbarkeit & KI-Automatisierung für Treuhänder und Kanzleien",
  description:
    "Digitale Infrastruktur für kleine Professional-Services-Firmen in Liechtenstein und der Schweiz: Website, Sichtbarkeit und KI-Automatisierung aus einer Hand.",
  openGraph: {
    title: "Kevin Meier — Web, Sichtbarkeit & KI-Automatisierung",
    description:
      "Digitale Infrastruktur für kleine Professional-Services-Firmen in Liechtenstein und der Schweiz.",
    type: "website",
    locale: "de_CH",
  },
};

export const viewport: Viewport = {
  themeColor: "#10120F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
