import type { Metadata } from "next";
import { Space_Grotesk, Instrument_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "ScaleGP by SCALE X — Clinic Management for Malaysian GP Practices",
  description:
    "Clinic software that shows its numbers. Queue, consultation, dispensary, billing, and panel claims in one system built for Malaysian GP clinics — transparent pricing, no lock-in. By SCALE X AGENCY.",
  metadataBase: new URL("https://scalegp.my"),
  openGraph: {
    title: "ScaleGP — Clinic Management for Malaysian GP Practices",
    description:
      "Queue, consultation, dispensary, billing, and panel claims in one system built for Malaysian GP clinics — transparent pricing, no lock-in.",
    url: "https://scalegp.my",
    siteName: "ScaleGP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} ${instrumentSans.variable} ${plexMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
