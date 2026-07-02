// src/app/tentang/page.tsx
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Target, Eye, Users, ShieldCheck, Award, CheckCircle2, Scale, Building2 } from "lucide-react";
import Link from "next/link";

export default function TentangPage() {
  return (
    <main>
      {/* 1. Page Header - Premium Dark */}
      <section className="relative bg-gradient-hero text-white py-16 sm:py-20 overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />
        
        <Container className="relative z-10 text-center">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4">
            Tentang <span className="gradient-text-gold">Yulin Law Office</span>
          </h1>
          <p className="text-lg text-neutral-300 max-w-2xl mx-auto">
            Membangun fondasi hukum yang kuat melalui integritas, keahlian, dan 
            dedikasi penuh untuk setiap klien.
          </p>
        </Container>
      </section>

      {/* 2. Story & Approach */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-serif text-2xl font-bold text-primary mb-4 flex items-center gap-2">
                <span className="h-0.5 w-8 bg-accent"></span>
                Siapa Kami
              </h2>
              <p className="text-neutral-600 leading-relaxed mb-4">
                <strong className="text-primary">Yulin Law Office</strong> adalah firma hukum yang berfokus 
                pada pendampingan hukum strategis untuk korporasi, UMKM, dan individu. Kami percaya bahwa 
                hukum adalah alat untuk memajukan bisnis, bukan sekadar penghalang.
              </p>
              <p className="text-neutral-600 leading-relaxed mb-4">
                Dengan pendekatan yang proaktif dan transparan, kami membantu klien menavigasi kompleksitas 
                regulasi dengan percaya diri. Setiap kasus ditangani dengan metodologi terstruktur: analisis 
                risiko mendalam, penyusunan strategi hukum, eksekusi terukur, dan evaluasi berkala bersama klien.
              </p>
              <p className="text-neutral-600 leading-relaxed">
                Berbasis di Bali kami telah melayani berbagai klien dari sektor properti, manufaktur, 
                teknologi, hingga individu dengan kasus perdata dan pidana.
              </p>
            </div>

            <div className="bg-neutral-50 p-6 rounded-xl border border-neutral-200 space-y-5">
              <div className="flex items-start gap-3">
                <Target className="h-5 w-5 text-accent mt-1 shrink-0" />
                <div>
                  <h3 className="font-semibold text-primary mb-1">Misi</h3>
                  <p className="text-sm text-neutral-600">
                    Memberikan pendampingan hukum yang proaktif, transparan, dan berorientasi pada 
                    tujuan bisnis klien dengan standar etika tertinggi.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Eye className="h-5 w-5 text-accent mt-1 shrink-0" />
                <div>
                  <h3 className="font-semibold text-primary mb-1">Visi</h3>
                  <p className="text-sm text-neutral-600">
                    Menjadi firma hukum terpercaya & terdepan dalam konsultasi korporasi & 
                    penyelesaian sengketa di Indonesia.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="h-5 w-5 text-accent mt-1 shrink-0" />
                <div>
                  <h3 className="font-semibold text-primary mb-1">Nilai Inti</h3>
                  <ul className="text-sm text-neutral-600 space-y-1">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-accent" />
                      <span>Integritas & Kerahasiaan</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-accent" />
                      <span>Kolaborasi & Transparansi</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-accent" />
                      <span>Keunggulan & Hasil Nyata</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 3. Mengapa Memilih Kami */}
      <Section variant="muted">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-primary mb-3">
              Mengapa <span className="gradient-text-gold">Memilih Kami?</span>
            </h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">
              Keunggulan yang membedakan kami dari firma hukum lainnya
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Scale,
                title: "Pendekatan Strategis",
                desc: "Kami tidak hanya menyelesaikan masalah, tetapi juga mencegah masalah hukum sebelum terjadi melalui analisis risiko proaktif."
              },
              {
                icon: Building2,
                title: "Pengalaman Lintas Sektor",
                desc: "Tim kami memiliki pengalaman menangani kasus di berbagai industri: properti, manufaktur, teknologi, dan UMKM."
              },
              {
                icon: ShieldCheck,
                title: "Kerahasiaan Terjamin",
                desc: "Semua informasi klien dilindungi oleh Attorney-Client Privilege dan standar keamanan data ISO 27001."
              },
              {
                icon: Award,
                title: "Transparansi Biaya",
                desc: "Fee structure yang jelas di awal tanpa biaya tersembunyi. Anda tahu persis apa yang Anda bayar."
              },
              {
                icon: Users,
                title: "Komunikasi Responsif",
                desc: "Respons dalam 1x24 jam dan update berkala di setiap tahap penanganan kasus."
              },
              {
                icon: Target,
                title: "Berorientasi Hasil",
                desc: "Fokus pada solusi nyata yang melindungi hak dan kepentingan bisnis Anda, bukan sekadar proses."
              }
            ].map((item, i) => (
              <div key={i} className="group bg-white p-6 rounded-xl border border-neutral-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="h-12 w-12 rounded-lg bg-primary flex items-center justify-center text-white mb-4 group-hover:bg-accent transition-colors">
                  <item.icon size={24} />
                </div>
                <h3 className="font-serif text-xl font-bold text-primary mb-2">{item.title}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 4. Credentials & Associations */}
      <Section>
        <Container className="text-center">
          <h2 className="font-serif text-3xl font-bold text-primary mb-8">
            Afiliasi & <span className="gradient-text-gold">Sertifikasi</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-4 items-center">
            {[
              "Anggota PERADI",
              "Terakreditasi Kemenkumham",
              "ISO 27001 (Keamanan Data)",
              "Asosiasi Advokat Indonesia",
            ].map((badge) => (
              <div
                key={badge}
                className="flex items-center gap-2 px-5 py-3 bg-neutral-50 border border-neutral-200 rounded-full text-sm text-neutral-700 font-medium hover:border-accent hover:shadow-md transition"
              >
                <ShieldCheck className="h-4 w-4 text-accent" />
                {badge}
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 5. Final CTA */}
      <Section className="bg-gradient-hero text-white">
        <Container className="text-center max-w-3xl">
          <h2 className="font-serif text-3xl font-bold mb-4">
            Butuh Pendampingan Hukum <span className="gradient-text-gold">Spesifik?</span>
          </h2>
          <p className="text-neutral-200 mb-8">
            Konsultasikan kebutuhan Anda dengan tim kami. Privasi & kerahasiaan klien 
            menjadi prioritas utama.
          </p>
          <Link href="/kontak">
            <Button size="lg" className="btn-gradient-gold text-white px-8 shadow-lg shadow-accent/20">
              Hubungi Kami Sekarang
            </Button>
          </Link>
        </Container>
      </Section>
    </main>
  );
}