// src/components/layout/Footer.tsx
import Link from "next/link";
import { Mail, Phone, MapPin, } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-neutral-900 text-neutral-300">
      {/* Garis Emas di Atas Footer */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-transparent via-accent to-transparent"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Kolom 1: Brand & Logo */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-10 w-10 overflow-hidden">
              <img 
                src="/logo-yulinlawoffice.png" 
                alt="Yulin Law Office Logo" 
                className="h-full w-full object-contain"
              />
            </div>
            <h3 className="text-xl font-serif font-bold text-white">
              Yulin <span className="text-accent">Law Office</span>
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-neutral-400">
            Mitra hukum strategis yang mengutamakan integritas, keahlian, dan 
            solusi proaktif bagi korporasi, UMKM, dan individu.
          </p>
          
          {/* Social Media Icons */}
          <div className="flex gap-3 mt-6">
            <a 
  href="https://instagram.com" 
  target="_blank" 
  rel="noopener noreferrer"
  className="h-10 w-10 rounded-full border-2 border-accent flex items-center justify-center text-accent hover:bg-gradient-gold hover:text-white hover:border-transparent transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/40"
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
          <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <span className="h-0.5 w-6 bg-accent"></span>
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
                  className="text-neutral-400 hover:text-accent transition-colors relative group inline-block"
                >
                  {item.name}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full"></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Kolom 3: Layanan Unggulan */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <span className="h-0.5 w-6 bg-accent"></span>
            Layanan Unggulan
          </h4>
          <ul className="space-y-2 text-sm">
            {[
              "Sengketa Bisnis",
              "Litigasi & Arbitrase",
              "Hukum Ketenagakerjaan",
              "Sengketa Properti",
              "Review Kontrak",
            ].map((item) => (
              <li key={item}>
                <span className="text-neutral-400 hover:text-accent transition-colors cursor-default">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Kolom 4: Contact */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <span className="h-0.5 w-6 bg-accent"></span>
            Kontak
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-accent shrink-0" />
              <span className="text-neutral-400">Jadi Hill resident 2. Jl. Yeh Ho, Gang Puskopad 3, Kediri, Tabanan</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-accent shrink-0" />
              <a href="tel:+6285738942185" className="text-neutral-400 hover:text-accent transition-colors">
                +62 857 3894 2185
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-accent shrink-0" />
              <a href="mailto:info.yulinlawoffice@gmail.com" className="text-neutral-400 hover:text-accent transition-colors">
                info.yulinlawoffice@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Disclaimer & Copyright */}
      <div className="border-t border-neutral-800 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-3 text-center text-xs text-neutral-500 max-w-3xl mx-auto">
            ⚠️ Informasi di situs ini bersifat umum dan tidak merupakan nasihat hukum formal. 
            Konsultasikan langsung dengan advokat berlisensi untuk kasus spesifik Anda.
          </p>
          <p className="text-center text-xs text-neutral-500">
            &copy; {new Date().getFullYear()} Yulin Law Office. Hak cipta dilindungi undang-undang.
          </p>
        </div>
      </div>
    </footer>
  );
}