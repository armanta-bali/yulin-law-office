// src/app/layanan/page.tsx
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import {
  Building2,
  Scale,
  FileText,
  Landmark,
  TrendingUp,
  Shield,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Hukum Korporasi & Bisnis",
    shortDesc:
      "Pendampingan hukum menyeluruh untuk pendirian, operasional, hingga restrukturisasi bisnis.",
    details: [
      "Pendirian PT, Yayasan & Koperasi",
      "Merger, Akuisisi & Joint Venture",
      "Good Corporate Governance (GCG)",
      "Penyusunan & Review Kontrak Bisnis",
    ],
  },
  {
    icon: Scale,
    title: "Litigasi & Penyelesaian Sengketa",
    shortDesc:
      "Perwakilan profesional di pengadilan, arbitrase, dan mediasi untuk perlindungan hak maksimal.",
    details: [
      "Litigasi Perdata & Pidana Bisnis",
      "Arbitrase Nasional & Internasional",
      "Mediasi & Negosiasi Sengketa",
      "Penegakan Hak Kekayaan Intelektual",
    ],
  },
  {
    icon: FileText,
    title: "Hukum Ketenagakerjaan",
    shortDesc:
      "Solusi hukum terkait hubungan industrial, kontrak kerja, hingga penyelesaian PHK.",
    details: [
      "Penyusunan PKWT, PKWTT & Peraturan Perusahaan",
      "Audit Kepatuhan Ketenagakerjaan",
      "Penyelesaian Perselisihan PHK",
      "Representasi di Pengadilan Hubungan Industrial",
    ],
  },
  {
    icon: Landmark,
    title: "Hukum Properti & Pertanahan",
    shortDesc:
      "Keamanan transaksi dan penyelesaian sengketa atas aset properti & tanah.",
    details: [
      "Due Diligence Properti & Sertifikat",
      "Transaksi Jual Beli, Sewa & HGB/HGU",
      "Sengketa Batas & Kepemilikan Tanah",
      "Izin Mendirikan Bangunan (IMB/PBG)",
    ],
  },
  {
    icon: TrendingUp,
    title: "Konsultasi & Hukum Pajak",
    shortDesc:
      "Strategi perencanaan pajak yang efisien, legal, dan sesuai regulasi terbaru.",
    details: [
      "Perencanaan Pajak Korporasi & Pribadi",
      "Pemeriksaan & Keberatan Pajak",
      "Restitusi & Banding Pajak",
      "Transfer Pricing & Kepatuhan Lapor",
    ],
  },
  {
    icon: Shield,
    title: "Hukum Teknologi & Privasi Data",
    shortDesc:
      "Kepatuhan digital, perlindungan data pribadi, dan kontrak teknologi modern.",
    details: [
      "Kepatuhan UU PDP & GDPR",
      "Penyusunan Kebijakan Privasi & Terms",
      "Kontrak SaaS, Lisensi & IT Outsourcing",
      "Penanganan Pelanggaran Data & Cyber Crime",
    ],
  },
];

export default function LayananPage() {
  return (
    <main>
      {/* 1. Page Header */}
      <Section variant="muted" className="py-12 sm:py-16">
        <Container className="text-center">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-4">
            Layanan Hukum Terpadu
          </h1>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Solusi hukum yang disesuaikan dengan kompleksitas bisnis & kebutuhan
            pribadi Anda. Transparan, strategis, dan berorientasi pada hasil.
          </p>
        </Container>
      </Section>

      {/* 2. Services Grid */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="group p-6 bg-white rounded-xl border border-neutral-200 hover:border-primary-accent hover:shadow-lg transition-all duration-200 flex flex-col"
              >
                <div className="h-12 w-12 rounded-lg bg-neutral-50 flex items-center justify-center text-primary-accent mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                  <service.icon size={24} />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-2 group-hover:text-primary-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-neutral-600 mb-4 leading-relaxed">
                  {service.shortDesc}
                </p>
                <ul className="space-y-2 mb-6 flex-1">
                  {service.details.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-neutral-700"
                    >
                      <CheckCircle2 className="h-4 w-4 text-primary-accent mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant="outline"
                  className="w-full justify-center group-hover:bg-primary group-hover:text-white group-hover:border-primary"
                >
                  Konsultasi Layanan Ini{" "}
                  <ArrowRight size={16} className="ml-1" />
                </Button>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 3. How We Work */}
      <Section variant="muted">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary mb-3">
              Alur Kerja Kami
            </h2>
            <p className="text-neutral-600 max-w-xl mx-auto">
              Pendekatan terstruktur untuk memastikan setiap langkah hukum
              berjalan efisien & terukur.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Konsultasi Awal",
                desc: "Diskusi mendalam untuk memahami tujuan, risiko, & konteks bisnis Anda.",
              },
              {
                step: "02",
                title: "Analisis & Strategi",
                desc: "Riset regulasi, due diligence, & penyusunan opsi hukum terbaik.",
              },
              {
                step: "03",
                title: "Eksekusi & Pendampingan",
                desc: "Implementasi dokumen, negosiasi, atau representasi di forum hukum.",
              },
              {
                step: "04",
                title: "Monitoring & Evaluasi",
                desc: "Update berkala, penyesuaian strategi, & dokumentasi lengkap.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative bg-white p-6 rounded-xl border border-neutral-200 shadow-sm"
              >
                <div className="absolute -top-3 -left-3 h-8 w-8 bg-primary-accent text-white flex items-center justify-center font-bold text-sm rounded-full shadow-md">
                  {item.step}
                </div>
                <h4 className="font-semibold text-primary mb-2 mt-1">
                  {item.title}
                </h4>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 4. Final CTA */}
      <Section variant="primary">
        <Container className="text-center">
          <h2 className="font-serif text-2xl font-bold text-white mb-4">
            Tidak Yakin Layanan Mana yang Tepat?
          </h2>
          <p className="text-neutral-200 max-w-xl mx-auto mb-6">
            Tim kami akan membantu mendiagnosis kebutuhan hukum Anda secara
            gratis & tanpa komitmen.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-primary hover:bg-neutral-100"
            >
              Jadwalkan Konsultasi
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              Lihat Profil Tim
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}
