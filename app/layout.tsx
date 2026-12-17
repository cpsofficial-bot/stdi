import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "STDI — Saṅgha Theravāda Dhammayut Indonesia",
    template: "%s | STDI",
  },
  description:
    "Saṅgha Theravāda Dhammayut Indonesia (STDI) — ruang terbuka untuk belajar Dhamma, berlatih meditasi, dan menumbuhkan kebajikan bersama.",
  icons: { icon: "/logo-stdi.ico", apple: "/logo-stdi.png" },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#fcf8f0",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${plusJakarta.variable} ${playfair.variable}`}>
      <body>
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
