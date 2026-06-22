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
  Headphones
} from "lucide-react";

export default function KontakPage() {
  return (
    <main>
      {/* Page Header - Premium Dark */}
      <section className="relative bg-gradient-hero text-white py-16 sm:py-20 overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />
        
        <Container className="relative z-10 text-center">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4">
            Hubungi <span className="gradient-text-gold">Kami</span>
          </h1>
          <p className="text-lg text-neutral-300 max-w-2xl mx-auto">
            Tim advokat berpengalaman kami siap mendengarkan dan memberikan solusi 
            hukum strategis untuk kebutuhan Anda.
          </p>
        </Container>
      </section>

      {/* Quick Contact Cards */}
      <Section variant="muted" className="py-12">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 -mt-20 relative z-20">
            {/* WhatsApp Card */}
            <a 
              href="https://wa.me/6285738942185" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group bg-white p-6 rounded-xl border border-neutral-200 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="h-12 w-12 rounded-lg bg-accent flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                <MessageCircle size={24} />
              </div>
              <h3 className="font-serif font-bold text-primary mb-2">WhatsApp</h3>
              <p className="text-sm text-neutral-600 mb-3">Respons tercepat, langsung ke advokat kami</p>
              <p className="text-accent font-semibold text-sm">+62 857-3894-2185 →</p>
            </a>

            {/* Phone Card */}
            <a 
              href="tel:+6285738942185" 
              className="group bg-white p-6 rounded-xl border border-neutral-200 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="h-12 w-12 rounded-lg bg-accent flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                <Phone size={24} />
              </div>
              <h3 className="font-serif font-bold text-primary mb-2">Telepon Kantor</h3>
              <p className="text-sm text-neutral-600 mb-3">Bicara langsung dengan resepsionis kami</p>
              <p className="text-accent font-semibold text-sm">+62 857-3894-2185 →</p>
            </a>

            {/* Email Card */}
            <a 
              href="mailto:info.yulinlawoffice@gmail.com" 
              className="group bg-white p-6 rounded-xl border border-neutral-200 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="h-12 w-12 rounded-lg bg-accent flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                <Mail size={24} />
              </div>
              <h3 className="font-serif font-bold text-primary mb-2">Email Resmi</h3>
              <p className="text-sm text-neutral-600 mb-3">Untuk dokumen dan inquiry formal</p>
              <p className="text-accent font-semibold text-sm">info.yulinlawoffice@gmail.com →</p>
            </a>
          </div>
        </Container>
      </Section>

      {/* Main Contact Content */}
      <Section className="py-12">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Kolom Kiri: Info Kontak */}
            <div className="space-y-8">
              <div>
                <h2 className="font-serif text-2xl font-bold text-primary mb-6 flex items-center gap-2">
                  <span className="h-0.5 w-8 bg-accent"></span>
                  Informasi Kantor
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-4 bg-neutral-50 rounded-lg hover:bg-white hover:shadow-md transition">
                    <MapPin className="h-5 w-5 text-accent mt-1 shrink-0" />
                    <div>
                      <p className="font-medium text-neutral-800">Kantor</p>
                      <p className="text-sm text-neutral-600">
                        Jadi Hill resident 2. Jl. Yeh Ho, Gang Puskopad 3, Kediri, Tabanan
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 p-4 bg-neutral-50 rounded-lg hover:bg-white hover:shadow-md transition">
                    <Clock className="h-5 w-5 text-accent mt-1 shrink-0" />
                    <div className="flex-1">
                      <p className="font-medium text-neutral-800 mb-2">Jam Operasional</p>
                      <ul className="text-sm text-neutral-600 space-y-1">
                        <li className="flex justify-between">
                          <span>Senin - Jumat</span>
                          <span className="font-medium">09.00 - 17.00 WIB</span>
                        </li>
                        <li className="flex justify-between">
                          <span>Sabtu</span>
                          <span className="font-medium">09.00 - 13.00 WIB (By Appointment)</span>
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
                <h3 className="font-serif text-lg font-bold text-primary mb-3 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-accent" /> 
                  Lokasi Kami
                </h3>
                <div className="aspect-video rounded-xl overflow-hidden border border-neutral-200 shadow-md">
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
              <div className="bg-linear-to-br from-primary to-primary-light text-white p-6 rounded-xl">
                <h3 className="font-serif text-lg font-bold mb-4 flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-accent" /> 
                  Jaminan Kerahasiaan
                </h3>
                <ul className="space-y-3 text-sm text-neutral-200">
                  <li className="flex items-start gap-2">
                    <Lock className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                    <span>Semua informasi yang Anda kirim dilindungi <strong className="text-accent">Attorney-Client Privilege</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ShieldCheck className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                    <span>Data Anda dienkripsi dan tidak akan dibagikan ke pihak ketiga</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Award className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                    <span>Konsultasi awal <strong className="text-accent">GRATIS</strong> tanpa kewajiban</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Kolom Kanan: Form */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <div className="bg-white p-6 sm:p-8 rounded-xl border border-neutral-200 shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-10 w-10 rounded-lg bg-accent flex items-center justify-center text-white">
                    <Headphones size={20} />
                  </div>
                  <div>
                    <h2 className="font-serif text-xl font-bold text-primary">
                      Kirim Pesan
                    </h2>
                    <p className="text-sm text-neutral-500">Respons dalam 1x24 jam</p>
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
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="font-serif text-3xl font-bold text-primary mb-3">
                Pertanyaan <span className="gradient-text-gold">Umum</span>
              </h2>
              <p className="text-neutral-600">Jawaban untuk pertanyaan yang sering diajukan klien</p>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: "Apakah konsultasi awal benar-benar gratis?",
                  a: "Ya, konsultasi awal selama 30 menit sepenuhnya gratis. Kami akan mendengarkan masalah Anda dan memberikan gambaran awal solusi yang harus diambil."
                },
                {
                  q: "Berapa biaya jasa hukum untuk kasus saya?",
                  a: "Biaya bervariasi tergantung kompleksitas kasus. Kami menawarkan transparansi penuh dengan fee structure yang jelas sebelum memulai kerja sama."
                },
                {
                  q: "Apakah data saya aman?",
                  a: "Tentu. Kami menerapkan standar keamanan data ISO 27001 dan semua komunikasi dilindungi oleh Attorney-Client Privilege."
                },
                {
                  q: "Bisakah saya konsultasi secara online?",
                  a: "Ya, kami menyediakan konsultasi via Zoom, Google Meet, atau WhatsApp Video Call untuk klien yang berada di luar Jakarta atau memiliki keterbatasan waktu."
                }
              ].map((faq, i) => (
                <div key={i} className="bg-white p-6 rounded-xl border border-neutral-200 hover:shadow-md transition">
                  <h3 className="font-semibold text-primary mb-2 flex items-start gap-2">
                    <span className="text-accent font-serif text-lg">{i + 1}.</span>
                    {faq.q}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed pl-7">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}