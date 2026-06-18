// src/components/layout/Header.tsx
"use client";
import { useState } from "react";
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

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-neutral-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="h-8 w-8 rounded bg-primary flex items-center justify-center text-white font-serif font-bold text-lg transition-transform group-hover:scale-105">
              T
            </div>
            <span className="text-xl font-serif font-semibold text-primary">
              Yulin Law Office
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-neutral-600 hover:text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/kontak"
              className="ml-2 px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-light rounded-md transition-colors"
            >
              Konsultasi
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 text-neutral-600 hover:text-primary transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Tutup menu" : "Buka menu"}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Panel */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-neutral-200 animate-in fade-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-base font-medium text-neutral-700 hover:text-primary py-2 px-2 rounded-md hover:bg-neutral-50 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/kontak"
                className="mt-2 px-4 py-3 text-center text-sm font-medium text-white bg-primary hover:bg-primary-light rounded-md transition-colors"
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
