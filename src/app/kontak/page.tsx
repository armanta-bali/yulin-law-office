// src/app/kontak/page.tsx
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import ContactForm from "@/components/contact/ContactForm";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function KontakPage() {
  return (
    <main>
      {/* Page Header */}
      <Section variant="muted" className="py-12 sm:py-16">
        <Container className="text-center">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-4">
            Hubungi Kami
          </h1>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Tim kami siap mendengarkan kebutuhan hukum Anda. Isi form di samping
            atau hubungi langsung melalui kontak berikut.
          </p>
        </Container>
      </Section>

      {/* Contact Content */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Kolom Kiri: Info Kontak */}
            <div className="space-y-8">
              <div>
                <h2 className="font-serif text-xl font-bold text-primary mb-4">
                  Informasi Kontak
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary-accent mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-neutral-800">
                        Kantor Pusat
                      </p>
                      <p className="text-sm text-neutral-600">
                        Jl. Jend. Sudirman Kav. 88, Jakarta Selatan 12190
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-primary-accent flex-shrink-0" />
                    <div>
                      <p className="font-medium text-neutral-800">Telepon</p>
                      <p className="text-sm text-neutral-600">
                        +62 21 5555 8888
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-primary-accent flex-shrink-0" />
                    <div>
                      <p className="font-medium text-neutral-800">Email</p>
                      <p className="text-sm text-neutral-600">
                        info@yulinlawoffice.id
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-lg font-bold text-primary mb-3 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary-accent" /> Jam
                  Operasional
                </h3>
                <ul className="text-sm text-neutral-600 space-y-1">
                  <li className="flex justify-between">
                    <span>Senin - Jumat</span>
                    <span className="font-medium">09.00 - 17.00 WIB</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sabtu</span>
                    <span className="font-medium">
                      09.00 - 13.00 WIB (Janji Temu)
                    </span>
                  </li>
                  <li className="flex justify-between">
                    <span>Minggu & Libur</span>
                    <span className="font-medium">Tutup</span>
                  </li>
                </ul>
              </div>

              {/* Placeholder Map */}
              <div className="aspect-video bg-neutral-100 rounded-xl border border-neutral-200 flex items-center justify-center text-neutral-500 text-sm">
                🗺️ Embed Google Maps akan ditambahkan di sini
              </div>
            </div>

            {/* Kolom Kanan: Form */}
            <div className="bg-white p-6 sm:p-8 rounded-xl border border-neutral-200 shadow-sm">
              <h2 className="font-serif text-xl font-bold text-primary mb-6">
                Kirim Pesan
              </h2>
              <ContactForm />
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
