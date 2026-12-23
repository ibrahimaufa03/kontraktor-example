import type { Metadata } from "next";
import { Manrope, Instrument_Serif, IBM_Plex_Mono } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";
const sans = Manrope({ subsets: ["latin"], variable: "--f-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--f-serif" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-mono" });
export const metadata: Metadata = {
  metadataBase: new URL("https://aksara.example"),
  title: { default: "AKSARA | Architecture & Engineering", template: "%s | AKSARA" },
  description: "AKSARA is an architecture and engineering studio designing buildings that feel effortless to be in.",
  openGraph: { siteName: "AKSARA", type: "website", images: "/images/corridor.jpg" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body><Navbar /><main>{children}</main><Footer /></body>
    </html>
  );
}
