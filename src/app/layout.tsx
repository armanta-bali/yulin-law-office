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

export const metadata: Metadata = {
  metadataBase: new URL("https://yulinlaw.id"), // 🔁 Ganti nanti saat deploy
  
  title: {
    default: "Yulin Law Office | Konsultan Hukum Profesional",
    template: "%s | Yulin Law Office",
  },
  
  description:
    "Mitra hukum terpercaya untuk korporasi, bisnis, dan individu. Pendampingan strategis, transparan, dan berorientasi hasil.",
  
  keywords: [
    "advokat jakarta",
    "konsultan hukum",
    "law office indonesia",
    "pengacara bisnis",
    "litigasi perdata",
    "hukum korporasi",
    "yulin law office",
  ],
  
  authors: [{ name: "Yulin Law Office" }],
  creator: "Yulin Law Office",
  publisher: "Yulin Law Office",
  
  // ✅ KONFIGURASI FAVICON YANG BENAR
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  
  // ✅ OpenGraph untuk social media
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://yulinlaw.id",
    siteName: "Yulin Law Office",
    title: "Yulin Law Office | Konsultan Hukum Profesional",
    description:
      "Mitra hukum terpercaya untuk korporasi, bisnis, dan individu. Pendampingan strategis, transparan, dan berorientasi hasil.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Yulin Law Office - Konsultan Hukum Profesional",
      },
    ],
  },
  
  // ✅ Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Yulin Law Office | Konsultan Hukum Profesional",
    description:
      "Mitra hukum terpercaya untuk korporasi, bisnis, dan individu.",
    images: ["/og-image.jpg"],
  },
  
  // ✅ Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  
  // ✅ Manifest untuk PWA
  manifest: "/site.webmanifest",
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
      <body className="flex flex-col min-h-screen font-sans text-neutral-700 antialiased bg-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-100 focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-md focus:shadow-lg"
        >
          Lewati ke konten utama
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}