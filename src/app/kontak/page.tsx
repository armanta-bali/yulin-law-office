// src/app/kontak/page.tsx
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import ContactForm from "@/components/contact/ContactForm";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  ShieldCheck,
  Lock,
  Award,
  Headphones,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontak Pengacara di Tabanan",
  description:
    "Hubungi Yulin Law Office di Kediri, Tabanan lewat WhatsApp, telepon, email, atau formulir.",
};

export default function KontakPage() {
  return (
    <>
      {/* Page Header - Premium Dark */}
      <section className="bg-gradient-hero relative overflow-hidden py-16 text-white sm:py-20">
        <div className="bg-accent/20 absolute top-10 left-10 h-32 w-32 rounded-full blur-3xl" />
        <div className="bg-accent/10 absolute right-10 bottom-10 h-40 w-40 rounded-full blur-3xl" />

        <Container className="relative z-10 text-center">
          <h1 className="mb-4 font-serif text-4xl font-bold sm:text-5xl">
            Hubungi <span className="gradient-text-gold">Kami</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-neutral-300">
            Kami siap mendengarkan dan memberikan pendampingan hukum untuk
            kebutuhan Anda.
          </p>
        </Container>
      </section>

      {/* Quick Contact Cards */}
      <Section variant="muted" className="py-12">
        <Container>
          <div className="relative z-20 -mt-20 grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* WhatsApp Card */}
            <a
              href="https://wa.me/6285738942185"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-neutral-200 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="bg-accent mb-4 flex h-12 w-12 items-center justify-center rounded-lg text-white transition-transform group-hover:scale-110">
                <MessageCircle size={24} />
              </div>
              <h3 className="text-primary mb-2 font-serif font-bold">
                WhatsApp
              </h3>
              <p className="mb-3 text-sm text-neutral-600">
                Respons tercepat, langsung ke advokat kami
              </p>
              <p className="text-accent text-sm font-semibold">
                +62 857-3894-2185 →
              </p>
            </a>

            {/* Phone Card */}
            <a
              href="tel:+6285738942185"
              className="group rounded-xl border border-neutral-200 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="bg-accent mb-4 flex h-12 w-12 items-center justify-center rounded-lg text-white transition-transform group-hover:scale-110">
                <Phone size={24} />
              </div>
              <h3 className="text-primary mb-2 font-serif font-bold">
                Telepon Kantor
              </h3>
              <p className="mb-3 text-sm text-neutral-600">
                Bicara langsung dengan kami
              </p>
              <p className="text-accent text-sm font-semibold">
                +62 857-3894-2185 →
              </p>
            </a>

            {/* Email Card */}
            <a
              href="mailto:komangyuliantari.sh@gmail.com"
              className="group rounded-xl border border-neutral-200 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="bg-accent mb-4 flex h-12 w-12 items-center justify-center rounded-lg text-white transition-transform group-hover:scale-110">
                <Mail size={24} />
              </div>
              <h3 className="text-primary mb-2 font-serif font-bold">
                Email Resmi
              </h3>
              <p className="mb-3 text-sm text-neutral-600">
                Untuk dokumen dan pertanyaan resmi
              </p>
              <p className="text-accent text-sm font-semibold">
                komangyuliantari.sh@gmail.com →
              </p>
            </a>
          </div>
        </Container>
      </Section>

      {/* Main Contact Content */}
      <Section className="py-12">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Kolom Kiri: Info Kontak */}
            <div className="space-y-8">
              <div>
                <h2 className="text-primary mb-6 flex items-center gap-2 font-serif text-2xl font-bold">
                  <span className="bg-accent h-0.5 w-8"></span>
                  Informasi Kantor
                </h2>

                <div className="space-y-4">
                  <div className="flex items-start gap-3 rounded-lg bg-neutral-50 p-4 transition hover:bg-white hover:shadow-md">
                    <MapPin className="text-accent mt-1 h-5 w-5 shrink-0" />
                    <div>
                      <p className="font-medium text-neutral-800">Kantor</p>
                      <p className="text-sm text-neutral-600">
                        Jadi Hill resident 2. Jl. Yeh Ho, Gang Puskopad 3,
                        Kediri, Tabanan
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-lg bg-neutral-50 p-4 transition hover:bg-white hover:shadow-md">
                    <Clock className="text-accent mt-1 h-5 w-5 shrink-0" />
                    <div className="flex-1">
                      <p className="mb-2 font-medium text-neutral-800">
                        Jam Operasional
                      </p>
                      <ul className="space-y-1 text-sm text-neutral-600">
                        <li className="flex justify-between">
                          <span>Senin - Jumat</span>
                          <span className="font-medium">
                            09.00 - 17.00 WITA
                          </span>
                        </li>
                        <li className="flex justify-between">
                          <span>Sabtu</span>
                          <span className="font-medium">
                            09.00 - 13.00 WITA (By Appointment)
                          </span>
                        </li>
                        <li className="flex justify-between">
                          <span>Minggu & Libur</span>
                          <span className="font-medium">Tutup</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div>
                <h3 className="text-primary mb-3 flex items-center gap-2 font-serif text-lg font-bold">
                  <MapPin className="text-accent h-5 w-5" />
                  Lokasi Kami
                </h3>
                <div className="aspect-video overflow-hidden rounded-xl border border-neutral-200 shadow-md">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3945.695902621539!2d115.13948829999998!3d-8.528875299999989!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd23b81fcae4bf9%3A0xc9c26aef6827e32e!2sYulin%20Law%20Office%20%26%20Partner!5e0!3m2!1sid!2sid!4v1782060776409!5m2!1sid!2sid"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Lokasi Yulin Law Office"
                  />
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="from-primary to-primary-light rounded-xl bg-linear-to-br p-6 text-white">
                <h3 className="mb-4 flex items-center gap-2 font-serif text-lg font-bold">
                  <ShieldCheck className="text-accent h-5 w-5" />
                  Jaminan Kerahasiaan
                </h3>
                <ul className="space-y-3 text-sm text-neutral-200">
                  <li className="flex items-start gap-2">
                    <Lock className="text-accent mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      Semua informasi yang Anda kirim dilindungi dan{" "}
                      <strong className="text-accent">
                        dijamin kerahasiaannya
                      </strong>
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ShieldCheck className="text-accent mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      Data Anda hanya digunakan untuk menanggapi pertanyaan Anda
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Award className="text-accent mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      Konsultasi awal{" "}
                      <strong className="text-accent">GRATIS</strong> tanpa
                      kewajiban
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Kolom Kanan: Form */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-lg sm:p-8">
                <div className="mb-6 flex items-center gap-3">
                  <div className="bg-accent flex h-10 w-10 items-center justify-center rounded-lg text-white">
                    <Headphones size={20} />
                  </div>
                  <div>
                    <h2 className="text-primary font-serif text-xl font-bold">
                      Kirim Pesan
                    </h2>
                    <p className="text-sm text-neutral-500">
                      Respons dalam 1x24 jam
                    </p>
                  </div>
                </div>
                <ContactForm />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* FAQ Section */}
      <Section variant="muted">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="mb-10 text-center">
              <h2 className="text-primary mb-3 font-serif text-3xl font-bold">
                Pertanyaan <span className="gradient-text-gold">Umum</span>
              </h2>
              <p className="text-neutral-600">
                Jawaban untuk pertanyaan yang sering diajukan klien
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: "Apakah konsultasi awal benar-benar gratis?",
                  a: "Ya, konsultasi awal selama 30 menit sepenuhnya gratis. Kami akan mendengarkan masalah Anda dan memberikan gambaran awal langkah yang bisa diambil.",
                },
                {
                  q: "Berapa biaya jasa hukum untuk kasus saya?",
                  a: "Biaya bervariasi tergantung kompleksitas kasus. Kami menawarkan transparansi penuh dengan rincian biaya yang jelas sebelum memulai kerja sama.",
                },
                {
                  q: "Apakah data saya aman?",
                  a: "Informasi klien kami jaga kerahasiaannya sesuai kewajiban advokat.",
                },
                {
                  q: "Bisakah saya konsultasi secara online?",
                  a: "Ya, kami menyediakan konsultasi via Zoom, Google Meet, atau WhatsApp Video Call bila Anda tidak bisa datang ke kantor.",
                },
              ].map((faq, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-neutral-200 bg-white p-6 transition hover:shadow-md"
                >
                  <h3 className="text-primary mb-2 flex items-start gap-2 font-semibold">
                    <span className="text-accent font-serif text-lg">
                      {i + 1}.
                    </span>
                    {faq.q}
                  </h3>
                  <p className="pl-7 text-sm leading-relaxed text-neutral-600">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
