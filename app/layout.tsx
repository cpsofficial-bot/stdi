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

const SITE_URL = "https://stdi.pannasikkha.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "STDI — Saṅgha Theravāda Dhammayut Indonesia",
    template: "%s | STDI — Saṅgha Theravāda Dhammayut Indonesia",
  },
  description:
    "Website resmi Saṅgha Theravāda Dhammayut Indonesia (STDI). Temukan peta persebaran vihara & cetiya binaan STDI, profil anggota Sangha, agenda kegiatan, dan informasi Dhamma.",
  keywords: [
    "STDI",
    "Saṅgha Theravāda Dhammayut Indonesia",
    "Sangha Theravada Dhammayut Indonesia",
    "Vihara STDI",
    "Bhikkhu STDI",
    "Theravada Indonesia",
    "Dhammayut Indonesia",
    "Daftar Vihara STDI",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    siteName: "STDI — Saṅgha Theravāda Dhammayut Indonesia",
    title: "STDI — Saṅgha Theravāda Dhammayut Indonesia",
    description:
      "Jejaring vihara & cetiya binaan, profil para Bhikkhu Sangha, dan agenda kegiatan Saṅgha Theravāda Dhammayut Indonesia (STDI).",
    images: [
      {
        url: "/logo-stdi.png",
        width: 512,
        height: 512,
        alt: "Logo Saṅgha Theravāda Dhammayut Indonesia (STDI)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "STDI — Saṅgha Theravāda Dhammayut Indonesia",
    description:
      "Jejaring vihara & cetiya binaan, profil para Bhikkhu Sangha, dan agenda kegiatan STDI.",
    images: ["/logo-stdi.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: { icon: "/logo-stdi.ico", apple: "/logo-stdi.png" },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Saṅgha Theravāda Dhammayut Indonesia",
  alternateName: ["STDI", "Sangha Theravada Dhammayut Indonesia"],
  url: SITE_URL,
  logo: `${SITE_URL}/logo-stdi.png`,
  sameAs: ["https://www.instagram.com/stdi.id/"],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+62-822-7785-8188",
    contactType: "customer service",
    areaServed: "ID",
    availableLanguage: ["Indonesian"],
  },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
