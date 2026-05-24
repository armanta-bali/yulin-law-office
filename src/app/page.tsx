// src/app/page.tsx
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import {
  Scale,
  Shield,
  Users,
  Building2,
  FileText,
  Phone,
  ChevronRight,
  Award,
  Clock,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* 1. Hero Section */}
      <Section variant="primary" className="relative overflow-hidden">
        <Container className="relative z-10 text-center py-16 sm:py-24">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-white">
            Solusi Hukum Strategis untuk Bisnis & Individu
          </h1>
          <p className="text-lg sm:text-xl text-neutral-200 max-w-2xl mx-auto mb-8 leading-relaxed">
            Tetra Law Office menghadirkan advokat berpengalaman dengan
            pendekatan terukur, transparan, dan berorientasi pada hasil nyata.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-primary hover:bg-neutral-100"
            >
              Konsultasi Gratis
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              Pelajari Layanan Kami
            </Button>
          </div>
        </Container>
      </Section>

      {/* 2. Practice Areas Preview */}
      <Section>
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary mb-3">
              Bidang Praktik Kami
            </h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">
              Layanan hukum komprehensif yang disesuaikan dengan kebutuhan
              spesifik klien.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Building2,
                title: "Hukum Korporasi & Bisnis",
                desc: "Pendirian, merger, akuisisi, dan kepatuhan regulasi.",
              },
              {
                icon: Scale,
                title: "Litigasi & Penyelesaian Sengketa",
                desc: "Perwakilan di pengadilan, arbitrase, dan mediasi.",
              },
              {
                icon: FileText,
                title: "Hukum Ketenagakerjaan",
                desc: "Kontrak, PHK, perselisihan hubungan industrial.",
              },
              {
                icon: Shield,
                title: "Hukum Properti & Tanah",
                desc: "Sertifikasi, transaksi, sengketa kepemilikan.",
              },
              {
                icon: TrendingUp,
                title: "Hukum Pajak",
                desc: "Konsultasi perencanaan, banding, dan kepatuhan pajak.",
              },
              {
                icon: Phone,
                title: "Hukum Teknologi & Privasi",
                desc: "Perlindungan data, kontrak digital, dan kepatuhan UU PDP.",
              },
            ].map((area, i) => (
              <Link
                href="/layanan"
                key={i}
                className="group p-6 rounded-xl border border-neutral-200 hover:border-primary-accent hover:shadow-md transition-all duration-200 bg-white"
              >
                <div className="h-10 w-10 rounded-lg bg-neutral-50 flex items-center justify-center text-primary-accent mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                  <area.icon size={20} />
                </div>
                <h3 className="text-lg font-semibold text-primary mb-2 group-hover:text-primary-accent transition-colors">
                  {area.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {area.desc}
                </p>
                <div className="mt-4 text-sm font-medium text-primary flex items-center gap-1 group-hover:text-primary-accent">
                  Pelajari <ChevronRight size={16} />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* 3. Why Choose Tetra + Stats */}
      <Section variant="muted">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary mb-4">
                Mengapa Memilih Tetra Law?
              </h2>
              <p className="text-neutral-600 mb-8 leading-relaxed">
                Kami menggabungkan keahlian hukum yang mendalam dengan pemahaman
                bisnis yang praktis. Setiap kasus ditangani dengan strategi yang
                jelas, komunikasi transparan, dan komitmen penuh pada
                perlindungan kepentingan klien.
              </p>
              <div className="space-y-4">
                {[
                  {
                    icon: Award,
                    title: "Terakreditasi & Berlisensi",
                    desc: "Anggota aktif PERADI dengan rekam jejak profesional terverifikasi.",
                  },
                  {
                    icon: Clock,
                    title: "Respons Cepat & Terukur",
                    desc: "SLA respons 24 jam dan update progres berkala untuk setiap kasus.",
                  },
                  {
                    icon: Users,
                    title: "Tim Multidisiplin",
                    desc: "Kolaborasi advokat, konsultan pajak, dan ahli spesialis sesuai kebutuhan.",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary-accent">
                      <item.icon size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">
                        {item.title}
                      </h4>
                      <p className="text-sm text-neutral-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { number: "15+", label: "Tahun Pengalaman" },
                { number: "500+", label: "Kasus Diselesaikan" },
                { number: "98%", label: "Tingkat Kepuasan" },
                { number: "50+", label: "Klien Korporat" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="bg-white p-6 rounded-xl border border-neutral-200 text-center shadow-sm"
                >
                  <div className="text-3xl font-bold text-primary-accent font-serif mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-neutral-600 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* 4. Final CTA Section */}
      <Section className="bg-primary text-white">
        <Container className="text-center py-12">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
            Siap Lindungi Hak & Kepentingan Anda?
          </h2>
          <p className="text-neutral-300 max-w-xl mx-auto mb-8">
            Jadwalkan konsultasi awal tanpa biaya. Tim kami akan menganalisis
            kebutuhan Anda dan memberikan arahan hukum yang jelas.
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="bg-primary-accent text-primary hover:bg-white font-semibold"
          >
            Jadwalkan Konsultasi Sekarang
          </Button>
        </Container>
      </Section>
    </main>
  );
}
