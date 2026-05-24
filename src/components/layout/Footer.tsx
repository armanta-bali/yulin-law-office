// src/components/layout/Footer.tsx
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Kolom 1: Brand */}
        <div>
          <h3 className="text-xl font-serif font-bold text-white mb-4">
            Tetra Law Office
          </h3>
          <p className="text-sm leading-relaxed">
            Mitra hukum terpercaya yang mengutamakan integritas, keahlian, dan
            solusi strategis bagi korporasi, UMKM, dan individu.
          </p>
        </div>

        {/* Kolom 2: Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Menu</h4>
          <ul className="space-y-2 text-sm">
            {[
              "Tentang Kami",
              "Layanan",
              "Insight Hukum",
              "Karir",
              "Kontak",
            ].map((item) => (
              <li key={item}>
                <Link
                  href={`/${item.toLowerCase().replace(/\s/g, "-")}`}
                  className="hover:text-primary-accent transition-colors"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Kolom 3: Contact */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Kontak</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-primary-accent flex-shrink-0" />
              <span>Jl. Jend. Sudirman Kav. 88, Jakarta Selatan 12190</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary-accent flex-shrink-0" />
              <span>+62 21 5555 8888</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary-accent flex-shrink-0" />
              <span>info@tetralaw.id</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Disclaimer & Copyright */}
      <div className="border-t border-neutral-800 py-6 text-center text-xs text-neutral-500">
        <p className="mb-2 max-w-3xl mx-auto px-4">
          ⚠️ Informasi di situs ini bersifat umum dan tidak merupakan nasihat
          hukum formal. Konsultasikan langsung dengan advokat berlisensi untuk
          kasus spesifik Anda.
        </p>
        <p>
          &copy; {new Date().getFullYear()} Tetra Law Office. Hak cipta
          dilindungi undang-undang.
        </p>
      </div>
    </footer>
  );
}
