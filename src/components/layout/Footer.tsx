// src/components/layout/Footer.tsx
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-neutral-900 text-neutral-300">
      {/* Garis Emas di Atas Footer */}
      <div className="via-accent absolute top-0 right-0 left-0 h-1 bg-linear-to-r from-transparent to-transparent"></div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        {/* Kolom 1: Brand & Logo */}
        <div className="md:col-span-1">
          <div className="mb-4 flex items-center gap-2">
            <div className="h-10 w-10 overflow-hidden">
              <img
                src="/logo-yulinlawoffice.png"
                alt="Yulin Law Office Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <h3 className="font-serif text-xl font-bold text-white">
              Yulin <span className="text-accent">Law Office</span>
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-neutral-400">
            Kantor hukum yang berfokus pada penyelesaian masalah hukum dengan
            mengedepankan profesionalisme, integritas dan kerahasiaan data
            klien.
          </p>

          {/* Social Media Icons */}
          <div className="mt-6 flex gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="border-accent text-accent hover:bg-gradient-gold hover:shadow-accent/40 flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:text-white hover:shadow-lg"
              aria-label="Instagram"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
          </div>
        </div>

        {/* Kolom 2: Quick Links */}
        <div>
          <h4 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
            <span className="bg-accent h-0.5 w-6"></span>
            Menu
          </h4>
          <ul className="space-y-2 text-sm">
            {[
              { name: "Tentang Kami", href: "/tentang" },
              { name: "Layanan", href: "/layanan" },
              { name: "Insight Hukum", href: "/insight" },
              { name: "Kontak", href: "/kontak" },
            ].map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="hover:text-accent group relative inline-block text-neutral-400 transition-colors"
                >
                  {item.name}
                  <span className="bg-accent absolute -bottom-0.5 left-0 h-0.5 w-0 transition-all group-hover:w-full"></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Kolom 3: Layanan Unggulan */}
        <div>
          <h4 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
            <span className="bg-accent h-0.5 w-6"></span>
            Layanan Unggulan
          </h4>
          <ul className="space-y-2 text-sm">
            {[
              "Pengangkatan (Adopsi) Anak",
              "Hukum Keluarga",
              "Review Kontrak",
            ].map((item) => (
              <li key={item}>
                <span className="hover:text-accent cursor-default text-neutral-400 transition-colors">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Kolom 4: Contact */}
        <div>
          <h4 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
            <span className="bg-accent h-0.5 w-6"></span>
            Kontak
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="text-accent mt-0.5 h-4 w-4 shrink-0" />
              <span className="text-neutral-400">
                Jadi Hill resident 2. Jl. Yeh Ho, Gang Puskopad 3, Kediri,
                Tabanan
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="text-accent h-4 w-4 shrink-0" />
              <a
                href="tel:+6285738942185"
                className="hover:text-accent text-neutral-400 transition-colors"
              >
                +62 857 3894 2185
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="text-accent h-4 w-4 shrink-0" />
              <a
                href="mailto:komangyuliantari.sh@gmail.com"
                className="hover:text-accent text-neutral-400 transition-colors"
              >
                komangyuliantari.sh@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Disclaimer & Copyright */}
      <div className="border-t border-neutral-800 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mx-auto mb-3 max-w-3xl text-center text-xs text-neutral-500">
            ⚠️ Informasi di situs ini bersifat umum dan tidak merupakan nasihat
            hukum formal. Konsultasikan langsung dengan advokat berlisensi untuk
            kasus spesifik Anda.
          </p>
          <p className="text-center text-xs text-neutral-500">
            &copy; {new Date().getFullYear()} Yulin Law Office. Hak cipta
            dilindungi undang-undang.
          </p>
        </div>
      </div>
    </footer>
  );
}
