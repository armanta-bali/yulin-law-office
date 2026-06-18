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
  title: {
    default: "Yulin Law Office | Konsultan Hukum Profesional",
    template: "%s | Yulin Law Office",
  },
  description:
    "Mitra hukum terpercaya untuk korporasi, bisnis, dan individu. Pendampingan strategis, transparan, dan berorientasi hasil.",
  metadataBase: new URL("https://yulinlaw.id"), // 🔁 Ganti nanti saat deploy
  openGraph: {
    title: "Yulin Law Office",
    description:
      "Mitra hukum terpercaya untuk korporasi, bisnis, dan individu.",
    type: "website",
    locale: "id_ID",
    siteName: "Yulin Law Office",
    images: [
      {
        url: "/og-image.jpg", // ✅ File di public/
        width: 1200,
        height: 630,
        alt: "Yulin Law Office - Konsultan Hukum Profesional",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yulin Law Office",
    description:
      "Mitra hukum terpercaya untuk korporasi, bisnis, dan individu.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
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
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className=" flex flex-col min-h-screen font-sans text-neutral-700 antialiased bg-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-md focus:shadow-lg"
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
