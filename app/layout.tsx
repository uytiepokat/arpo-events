import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ARPO Events — Cinematic Events, Precisely Produced",
  description:
    "ARPO Events creates cinematic, high-touch experiences for brands, companies, and private clients — from intimate gatherings to large-scale productions.",
  keywords: "events management, brand launches, corporate events, private celebrations, Manila, Philippines",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
