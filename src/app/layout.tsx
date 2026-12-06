import type { Metadata } from "next";
import { Unbounded, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const unbounded = Unbounded({ subsets: ["latin"], variable: "--font-unbounded", weight: ["400", "600", "800"] });
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], variable: "--font-instrument-serif", weight: "400", style: ["normal", "italic"] });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", weight: ["400", "500"] });

export const metadata: Metadata = {
  title: "Leticia Cardoso · Tatuagem em Londrina",
  description: "Realismo e blackwork em Londrina. Histórias transformadas em arte na pele.",
  robots: { index: false, follow: false }, // prévia: não indexar
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${unbounded.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}>
      <body className="font-mono">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
