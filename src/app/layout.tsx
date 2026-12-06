import type { Metadata } from "next";
import { Cormorant, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import { SunGlow } from "@/components/sun/sun-glow";
import { SiteNav } from "@/components/site-nav";
import "./globals.css";

const cormorant = Cormorant({ subsets: ["latin"], variable: "--font-cormorant", weight: ["300", "400", "500", "600"], style: ["normal", "italic"] });
const instrumentSans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument-sans", weight: ["400", "500", "600"] });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", weight: ["400", "500"] });

export const metadata: Metadata = {
  title: "Sunshine Ink · Estúdio de tatuagem em Londrina",
  description: "Estúdio de tatuagem em Londrina com Leticia Cardoso e Luisa. Histórias transformadas em arte na pele.",
  robots: { index: false, follow: false }, // prévia: não indexar
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${instrumentSans.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans">
        <SiteNav />
        <SmoothScroll>{children}</SmoothScroll>
        <SunGlow />
      </body>
    </html>
  );
}
