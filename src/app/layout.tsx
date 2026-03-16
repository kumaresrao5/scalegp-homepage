import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ScaleGP by SCALE X — Clinic Management for Malaysian GP Practices",
  description:
    "The smarter way to run your clinic. From queue to billing, everything in one seamless system built for Malaysian GP clinics. By SCALE X AGENCY.",
  metadataBase: new URL("https://cms.scalex.my"),
  openGraph: {
    title: "ScaleGP — Clinic Management for Malaysian GP Practices",
    description: "From queue to billing, everything in one seamless system built for Malaysian GP clinics.",
    url: "https://cms.scalex.my",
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
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
