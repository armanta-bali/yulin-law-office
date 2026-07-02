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
  HelpCircle,
  Star,
  Users,
  Baby, Heart, ShieldCheck,
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Building2,
    title: "Hukum Korporasi & Bisnis",
    shortDesc: "Pendampingan hukum menyeluruh untuk pendirian, operasional, hingga restrukturisasi bisnis.",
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
    shortDesc: "Perwakilan profesional di pengadilan, arbitrase, dan mediasi untuk perlindungan hak maksimal.",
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
    shortDesc: "Solusi hukum terkait hubungan industrial, kontrak kerja, hingga penyelesaian PHK.",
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
    shortDesc: "Keamanan transaksi dan penyelesaian sengketa atas aset properti & tanah.",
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
    shortDesc: "Strategi perencanaan pajak yang efisien, legal, dan sesuai regulasi terbaru.",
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
    shortDesc: "Kepatuhan digital, perlindungan data pribadi, dan kontrak teknologi modern.",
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
      {/* 1. Page Header - Premium Dark */}
      <section className="relative bg-gradient-hero text-white py-16 sm:py-20 overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />
        
        <Container className="relative z-10 text-center">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4">
            Layanan <span className="gradient-text-gold">Hukum Terpadu</span>
          </h1>
          <p className="text-lg text-neutral-300 max-w-2xl mx-auto">
            Solusi hukum strategis yang disesuaikan dengan kompleksitas bisnis & 
            kebutuhan pribadi Anda. Transparan, terukur, dan berorientasi pada hasil.
          </p>
        </Container>
      </section>

            {/* 3. SPESIALISASI HUKUM KELUARGA & ADOPSI (PREMIUM SECTION) */}
      <Section className="bg-neutral-50">
        <Container>
          <div className="text-center mb-10">
            <span className="inline-block px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-semibold tracking-wider uppercase mb-3">
              Spesialisasi Unggulan
            </span>
            <h2 className="font-serif text-3xl font-bold text-primary">
              Hukum Keluarga & <span className="gradient-text-gold">Adopsi Anak</span>
            </h2>
          </div>

          <div className="bg-white rounded-2xl border border-accent/30 shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-5">
              
              {/* Sisi Kiri: Highlight Visual (Dark & Gold) */}
              <div className="lg:col-span-2 bg-linear-to-br from-primary to-primary-light p-8 lg:p-12 text-white flex flex-col justify-center relative overflow-hidden">
                {/* Decorative Blob */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-accent/20 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />
                
                <div className="relative z-10">
                  <div className="h-16 w-16 rounded-2xl bg-gradient-gold flex items-center justify-center text-white mb-6 shadow-lg shadow-accent/30">
                    <Baby size={32} />
                  </div>
                  <h3 className="font-serif text-3xl font-bold mb-4 leading-tight">
                    Pendampingan <br/>
                    <span className="gradient-text-gold">Adopsi Anak</span>
                  </h3>
                  <p className="text-neutral-300 text-sm leading-relaxed mb-8">
                    Kami memahami bahwa ini bukan sekadar proses administratif, melainkan perjalanan emosional untuk menyatukan keluarga.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-sm">
                      <ShieldCheck className="h-5 w-5 text-accent shrink-0" />
                      <span>Kepastian Hukum Terjamin</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Heart className="h-5 w-5 text-accent shrink-0" />
                      <span>Menjaga Kepentingan Terbaik Anak</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Shield className="h-5 w-5 text-accent shrink-0" />
                      <span>Kerahasiaan Klien 100% Terjaga</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sisi Kanan: Detail Konten */}
              <div className="lg:col-span-3 p-8 lg:p-12">
                <h4 className="font-serif text-2xl font-bold text-primary mb-4">
                  Layanan Hukum Pengangkatan Anak
                </h4>
                <p className="text-neutral-600 leading-relaxed mb-6">
                  Yulin Law Office memberikan layanan pendampingan hukum secara menyeluruh dalam proses pengangkatan (adopsi) anak sesuai dengan ketentuan hukum yang berlaku di Indonesia. Kami membantu setiap tahapan agar proses berjalan tertib, memenuhi persyaratan administratif, dan memberikan kepastian hukum bagi seluruh pihak yang terlibat.
                </p>

                <h5 className="font-semibold text-primary mb-4 flex items-center gap-2">
                  <span className="h-0.5 w-6 bg-accent"></span>
                  Cakupan Layanan Kami:
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {[
                    "Konsultasi persyaratan & prosedur adopsi",
                    "Pendampingan penyusunan dokumen administrasi",
                    "Pembuatan surat kuasa & dokumen pendukung",
                    "Pendampingan di Dinas Sosial & instansi terkait",
                    "Permohonan penetapan adopsi di pengadilan",
                    "Adopsi antar negara (intercountry adoption)",
                    "Konsultasi akibat hukum, hak & kewajiban para pihak"
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-neutral-700">
                      <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Komitmen Box */}
                <div className="bg-neutral-50 border-l-4 border-accent p-5 rounded-r-lg mb-8">
                  <h5 className="font-semibold text-primary mb-2 flex items-center gap-2">
                    <Heart size={16} className="text-accent" /> Komitmen Kami
                  </h5>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Setiap pendampingan dilakukan secara profesional, menjaga kerahasiaan klien, serta mengedepankan kepatuhan terhadap peraturan perundang-undangan demi kepentingan terbaik bagi anak.
                  </p>
                </div>

                <Link href="/kontak">
                  <Button className="btn-gradient-gold text-white px-6 shadow-lg shadow-accent/20 hover:shadow-xl transition-all">
                    Konsultasi Adopsi Anak <ArrowRight size={16} className="ml-2" />
                  </Button>
                </Link>
              </div>

            </div>
          </div>
        </Container>
      </Section>

      {/* 2. Services Grid */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="group p-6 bg-white rounded-xl border border-neutral-200 hover:border-accent hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                {/* Icon dengan efek Dark Blue -> Emas */}
                <div className="h-14 w-14 rounded-xl bg-primary flex items-center justify-center text-white mb-4 group-hover:bg-accent transition-all duration-300 shadow-md group-hover:shadow-lg group-hover:shadow-accent/30">
                  <service.icon size={28} strokeWidth={1.5} />
                </div>
                
                <h3 className="text-xl font-serif font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-neutral-600 mb-4 leading-relaxed">
                  {service.shortDesc}
                </p>
                
                <ul className="space-y-2 mb-6 flex-1">
                  {service.details.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-neutral-700">
                      <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                
                <Link href="/kontak">
                  <Button
                    variant="outline"
                    className="w-full justify-center border-primary text-primary group-hover:text-accent group-hover:border-accent transition-all duration-300"
                  >
                    Konsultasi Layanan Ini <ArrowRight size={16} className="ml-1" />
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </Section>
      

      {/* 3. How We Work */}
      <Section variant="muted">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-primary mb-3">
              Alur Kerja <span className="gradient-text-gold">Kami</span>
            </h2>
            <p className="text-neutral-600 max-w-xl mx-auto">
              Pendekatan terstruktur untuk memastikan setiap langkah hukum berjalan efisien & terukur.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Konsultasi & Asesmen", desc: "Diskusi mendalam untuk memetakan fakta, risiko, & tujuan hukum Anda." },
              { step: "02", title: "Riset & Strategi", desc: "Analisis yurisprudensi, due diligence, & penyusunan opsi hukum terbaik." },
              { step: "03", title: "Eksekusi Hukum", desc: "Implementasi dokumen, negosiasi, atau representasi di forum hukum." },
              { step: "04", title: "Monitoring & Evaluasi", desc: "Update progres berkala, penyesuaian strategi, & dokumentasi lengkap." },
            ].map((item) => (
              <div
                key={item.step}
                className="relative bg-white p-6 rounded-xl border border-neutral-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="absolute -top-3 -left-3 h-8 w-8 bg-gradient-gold text-white flex items-center justify-center font-bold text-sm rounded-full shadow-md">
                  {item.step}
                </div>
                <h4 className="font-semibold text-primary mb-2 mt-1">{item.title}</h4>
                <p className="text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 4. FAQ Section */}
      <Section>
        <Container className="max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-primary mb-3">
              Pertanyaan <span className="gradient-text-gold">Umum</span>
            </h2>
            <p className="text-neutral-600">Jawaban untuk pertanyaan yang sering diajukan tentang layanan kami</p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Berapa biaya konsultasi awal?",
                a: "Konsultasi awal selama 30 menit sepenuhnya GRATIS. Kami akan mendengarkan masalah Anda dan memberikan gambaran solusi yang tepat untuk di ambil."
              },
              {
                q: "Apakah saya harus datang ke kantor untuk konsultasi?",
                a: "Tidak harus. Kami menyediakan konsultasi online via Zoom, Google Meet, atau WhatsApp Video Call untuk kenyamanan Anda."
              },
              {
                q: "Berapa lama proses penanganan kasus?",
                a: "Sangat bervariasi tergantung kompleksitas kasus. Kami akan memberikan estimasi timeline yang jelas di awal kerja sama."
              },
              {
                q: "Apakah data saya aman?",
                a: "Tentu. Semua informasi klien dilindungi oleh Attorney-Client Privilege dan standar keamanan data ISO 27001."
              },
              {
                q: "Bisakah saya konsultasi untuk beberapa layanan sekaligus?",
                a: "Tentu bisa. Kami sering menangani kasus yang melibatkan multiple aspek hukum. Tim kami akan menyusun strategi terpadu."
              }
            ].map((faq, i) => (
              <div key={i} className="bg-neutral-50 p-6 rounded-xl border border-neutral-200 hover:border-accent hover:shadow-md transition">
                <h3 className="font-semibold text-primary mb-2 flex items-start gap-2">
                  <HelpCircle className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                  {faq.q}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed pl-7">{faq.a}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 5. Trust Indicators */}
      <Section variant="muted">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-primary mb-3">
              Dipercaya oleh <span className="gradient-text-gold">Klien Kami</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                icon: Star,
                title: "Rating Kepuasan",
                value: "4.9/5",
                desc: "Berdasarkan feedback klien"
              },
              {
                icon: Users,
                title: "Klien Aktif",
                value: "10+",
                desc: "Dari berbagai sektor industri"
              },
              {
                icon: CheckCircle2,
                title: "Kasus Selesai",
                value: "20+",
                desc: "Dengan tingkat keberhasilan tinggi"
              }
            ].map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-neutral-200 text-center hover:shadow-lg transition">
                <div className="h-12 w-12 rounded-lg bg-gradient-gold flex items-center justify-center text-white mx-auto mb-4">
                  <stat.icon size={24} />
                </div>
                <p className="text-3xl font-bold gradient-text-gold font-serif mb-1">{stat.value}</p>
                <p className="font-semibold text-primary mb-1">{stat.title}</p>
                <p className="text-sm text-neutral-600">{stat.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 6. Final CTA */}
      <Section className="bg-gradient-hero text-white">
        <Container className="text-center max-w-3xl">
          <h2 className="font-serif text-3xl font-bold mb-4">
            Tidak Yakin Layanan Mana yang <span className="gradient-text-gold">Tepat?</span>
          </h2>
          <p className="text-neutral-200 mb-8">
            Kami akan membantu mendiagnosis kebutuhan hukum Anda secara gratis & berkomitmen.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/kontak">
              <Button size="lg" className="btn-gradient-gold text-white px-8 shadow-lg shadow-accent/20">
                Jadwalkan Konsultasi
              </Button>
            </Link>
            <Link href="/tentang">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10 px-8"
              >
                Lihat Profil Kami
              </Button>
            </Link>
          </div>
        </Container>
      </Section>
    </main>
  );
}