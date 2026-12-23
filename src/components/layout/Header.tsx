// src/components/layout/Header.tsx
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image"; // ✅ Tambah import Image
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Beranda", href: "/" },
  { name: "Tentang Kami", href: "/tentang" },
  { name: "Layanan", href: "/layanan" },
  { name: "Insight", href: "/insight" },
  { name: "Kontak", href: "/kontak" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Efek scroll: Navbar berubah jadi gelap & emas saat turun ke bawah
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-primary/95 border-accent/20 border-b shadow-lg backdrop-blur-md"
          : "border-b border-neutral-200 bg-white/95 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo dengan next/image */}
          <Link href="/" className="group flex items-center gap-2">
            <div className="relative h-9 w-9 overflow-hidden transition-transform group-hover:scale-105">
              <Image
                src="/logo-yulinlawoffice.png"
                alt="Yulin Law Office Logo"
                fill
                sizes="36px"
                className="object-contain"
                priority // ✅ Prioritas load karena di atas fold
              />
            </div>
            <span
              className={`font-serif text-xl font-semibold transition-colors ${
                isScrolled ? "text-white" : "text-primary"
              }`}
            >
              Yulin <span className="text-accent">Law Office</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`group relative text-sm font-medium transition-colors ${
                  isScrolled
                    ? "hover:text-accent text-neutral-200"
                    : "hover:text-primary text-neutral-600"
                }`}
              >
                {link.name}
                {/* Garis emas yang muncul saat hover */}
                <span className="bg-accent absolute -bottom-1 left-0 h-0.5 w-0 transition-all group-hover:w-full"></span>
              </Link>
            ))}
            <Link
              href="/kontak"
              className="btn-gradient-gold ml-2 rounded-md px-5 py-2 text-sm font-semibold text-white shadow-md transition-all hover:shadow-lg"
            >
              Konsultasi
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button
            className={`p-2 transition-colors md:hidden ${
              isScrolled
                ? "hover:text-accent text-white"
                : "hover:text-primary text-neutral-600"
            }`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Tutup menu" : "Buka menu"}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
            aria-expanded={isOpen}
          </button>
        </div>

        {/* ✅ Mobile Menu Panel - FIXED: Ikuti background scroll */}
        {isOpen && (
          <div
            className={`animate-in fade-in slide-in-from-top-2 border-t py-4 transition-all duration-200 md:hidden ${
              isScrolled
                ? "bg-primary/95 border-accent/20"
                : "border-neutral-200 bg-white"
            }`}
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`group relative overflow-hidden rounded-md px-4 py-3 text-base font-medium transition-all ${
                    isScrolled
                      ? "hover:text-accent text-neutral-200 hover:bg-white/10"
                      : "hover:text-accent text-neutral-700 hover:bg-neutral-50"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  <span className="relative z-10">{link.name}</span>
                </Link>
              ))}
              <Link
                href="/kontak"
                className="btn-gradient-gold mt-2 rounded-md px-4 py-3 text-center text-sm font-semibold text-white shadow-md transition-all hover:shadow-lg"
                onClick={() => setIsOpen(false)}
              >
                Konsultasi Gratis
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
