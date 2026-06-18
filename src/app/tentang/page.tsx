// src/app/tentang/page.tsx
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { teamMembers } from "@/lib/team";
import Image from "next/image";
import { Target, Eye, Users, ShieldCheck, ExternalLink } from "lucide-react";

export default function TentangPage() {
  return (
    <main>
      {/* 1. Page Header */}
      <Section variant="muted" className="py-12 sm:py-16">
        <Container className="text-center">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-4">
            Tentang Yulin Law Office
          </h1>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Membangun fondasi hukum yang kuat melalui integritas, keahlian, dan
            dedikasi penuh untuk setiap klien.
          </p>
        </Container>
      </Section>

      {/* 2. Story & Values */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-serif text-2xl font-bold text-primary mb-4">
                Sejarah & Pendekatan Kami
              </h2>
              <p className="text-neutral-600 leading-relaxed mb-4">
                Didirikan pada tahun 2026, Yulin Law Office lahir dari kebutuhan
                akan pendampingan hukum yang tidak hanya teknis, tetapi juga
                strategis. Kami percaya bahwa hukum adalah alat untuk memajukan
                bisnis, bukan sekadar penghalang.
              </p>
              <p className="text-neutral-600 leading-relaxed">
                Setiap kasus ditangani dengan metodologi terstruktur: analisis
                risiko mendalam, penyusunan strategi hukum, eksekusi terukur,
                dan evaluasi berkala bersama klien.
              </p>
            </div>
            <div className="bg-neutral-50 p-6 rounded-xl border border-neutral-200 space-y-5">
              <div className="flex items-start gap-3">
                <Target className="h-5 w-5 text-primary-accent mt-1 shrink-0" />
                <div>
                  <h3 className="font-semibold text-primary">Misi</h3>
                  <p className="text-sm text-neutral-600">
                    Memberikan pendampingan hukum yang proaktif, transparan, dan
                    berorientasi pada tujuan bisnis klien.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Eye className="h-5 w-5 text-primary-accent mt-1 shrink-0" />
                <div>
                  <h3 className="font-semibold text-primary">Visi</h3>
                  <p className="text-sm text-neutral-600">
                    Menjadi firma hukum terpercaya & terdepan dalam konsultasi
                    korporasi & penyelesaian sengketa di Indonesia.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="h-5 w-5 text-primary-accent mt-1 shrink-0" />
                <div>
                  <h3 className="font-semibold text-primary">Nilai Inti</h3>
                  <p className="text-sm text-neutral-600">
                    Integritas • Kolaborasi • Keunggulan • Kerahasiaan
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 3. Team Grid */}
      <Section variant="muted">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary mb-3">
              Tim Ahli Kami
            </h2>
            <p className="text-neutral-600 max-w-xl mx-auto">
              Didukung oleh advokat berlisensi dengan pengalaman lintas sektor
              industri & regulasi.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-xl overflow-hidden border border-neutral-200 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {/* Placeholder Foto (Ganti dengan next/image saat foto asli siap) */}
                <div className="aspect-square relative">
                  <Image
                    src={`/team/${member.initials.toLowerCase()}.jpg`} // Contoh: /team/af.jpg
                    alt={member.name}
                    fill
                    className="object-cover rounded-t-xl"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-primary text-lg leading-tight">
                    {member.name}
                  </h3>
                  <p className="text-sm text-primary-accent font-medium mb-2">
                    {member.position}
                  </p>
                  <p className="text-xs text-neutral-600 mb-3 line-clamp-2">
                    {member.specialty}
                  </p>
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-neutral-500 hover:text-primary-accent transition-colors"
                    >
                      <ExternalLink size={14} /> LinkedIn
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 4. Credentials & Associations */}
      <Section>
        <Container className="text-center">
          <h2 className="font-serif text-2xl font-bold text-primary mb-8">
            Afiliasi & Sertifikasi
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
                className="flex items-center gap-2 px-4 py-2 bg-neutral-50 border border-neutral-200 rounded-full text-sm text-neutral-700 font-medium"
              >
                <ShieldCheck className="h-4 w-4 text-primary-accent" />
                {badge}
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 5. Final CTA */}
      <Section variant="primary">
        <Container className="text-center">
          <h2 className="font-serif text-2xl font-bold text-white mb-4">
            Butuh Pendampingan Hukum Spesifik?
          </h2>
          <p className="text-neutral-200 max-w-xl mx-auto mb-6">
            Konsultasikan kebutuhan Anda dengan tim kami. Privasi & kerahasiaan
            klien menjadi prioritas utama.
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="bg-white text-primary hover:bg-neutral-100"
          >
            Hubungi Kami Sekarang
          </Button>
        </Container>
      </Section>
    </main>
  );
}
