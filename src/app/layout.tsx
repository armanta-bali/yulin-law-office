// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";

// Load font dengan konfigurasi optimal
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const siteUrl = "https://www.yulinlawoffice.com";
const title = "Pengacara di Tabanan, Bali | Yulin Law Office";
const description =
  "Advokat di Tabanan, Bali untuk pengangkatan anak (adopsi), hukum keluarga, perdata, dan pertanahan.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  verification: {
    google: "U0tvywkhSAqI0RKnX30SqAtT8tINFw-ClmfkBIwser0",
  },
  title: { default: title, template: "%s | Yulin Law Office" },
  description,
  alternates: { canonical: "./" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "./",
    siteName: "Yulin Law Office",
    title,
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg"],
  },
  manifest: "/site.webmanifest",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "Yulin Law Office",
  url: siteUrl,
  telephone: "+6285738942185",
  email: "komangyuliantari.sh@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jadi Hill Resident 2, Jl. Yeh Ho, Gang Puskopad 3",
    addressLocality: "Kediri, Tabanan",
    addressRegion: "Bali",
    addressCountry: "ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${playfair.variable}`}
      data-scroll-behavior="smooth"
    >
      {/* ❌ HAPUS <head> manual - biarkan Next.js handle sendiri */}
      <body className="flex min-h-screen flex-col bg-white font-sans text-neutral-700 antialiased">
        <a
          href="#main-content"
          className="focus:bg-primary sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-100 focus:rounded-md focus:px-4 focus:py-2 focus:text-white focus:shadow-lg"
        >
          Lewati ke konten utama
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
