// src/components/layout/Header.tsx
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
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
          ? "bg-primary/95 backdrop-blur-md shadow-lg border-b border-accent/20"
          : "bg-white/95 backdrop-blur-md border-b border-neutral-200"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
  <div className="h-9 w-9 overflow-hidden transition-transform group-hover:scale-105">
    <img 
      src="/logo-yulinlawoffice.png" 
      alt="Yulin Law Office Logo" 
      className="h-full w-full object-contain"
    />
  </div>
  <span className={`text-xl font-serif font-semibold transition-colors ${isScrolled ? 'text-white' : 'text-primary'}`}>
    Yulin <span className="text-accent">Law Office</span>
  </span>
</Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors relative group ${
                  isScrolled ? 'text-neutral-200 hover:text-accent' : 'text-neutral-600 hover:text-primary'
                }`}
              >
                {link.name}
                {/* Garis emas yang muncul saat hover */}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full"></span>
              </Link>
            ))}
            <Link
              href="/kontak"
              className="ml-2 px-5 py-2 text-sm font-semibold text-white btn-gradient-gold rounded-md shadow-md hover:shadow-lg transition-all"
            >
              Konsultasi
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button
            className={`md:hidden p-2 transition-colors ${isScrolled ? 'text-white hover:text-accent' : 'text-neutral-600 hover:text-primary'}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Tutup menu" : "Buka menu"}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Panel */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-neutral-200 animate-in fade-in slide-in-from-top-2 duration-200 bg-white">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-base font-medium text-neutral-700 hover:text-accent py-2 px-2 rounded-md hover:bg-neutral-50 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/kontak"
                className="mt-2 px-4 py-3 text-center text-sm font-semibold text-white btn-gradient-gold rounded-md shadow-md"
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