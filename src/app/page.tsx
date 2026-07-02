// src/app/page.tsx
"use client";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useInView } from "@/hooks/useInView";
import {
  Scale,
  Building2,
  FileText,
  Landmark,
  ShieldCheck,
  MessageCircle,
  Phone,
  Mail,
  CheckCircle2,
  Clock,
  Lock,
  Briefcase,
  Heart,
  Users,
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const [trustRef, trustInView] = useInView<HTMLDivElement>();
  const [statsRef, statsInView] = useInView<HTMLDivElement>();
  const [servicesRef, servicesInView] = useInView<HTMLDivElement>();
  const [stepsRef, stepsInView] = useInView<HTMLDivElement>();
  const [ctaRef, ctaInView] = useInView<HTMLDivElement>();

  // Data Layanan (Bahasa lebih profesional)
  const services = [
    {
      icon: Heart,
      title: "Pengangkatan Anak (Adopsi)",
      desc: "Pendampingan hukum end-to-end untuk proses adopsi, mulai dari verifikasi persyaratan, pengurusan penetapan pengadilan, hingga legalitas dokumen kependudukan anak.",
      outcome: "Kepastian hukum & legalitas adopsi terjamin.",
      isFeatured: true,
    },
    {
      icon: Users,
      title: "Hukum Keluarga",
      desc: "Penyelesaian perceraian, hak asuh anak, pembagian harta gono-gini, dan perjanjian pra-nikah dengan pendekatan yang empatik.",
      outcome: "Perlindungan hak keluarga & solusi damai.",
    },
    {
      icon: Scale,
      title: "Hukum Perdata",
      desc: "Penyelesaian sengketa kontrak, wanprestasi, perbuatan melawan hukum, dan pemulihan kerugian secara litigasi maupun non-litigasi.",
      outcome: "Keadilan perdata & kepastian hukum.",
    },
    {
      icon: Landmark,
      title: "Hukum Pertanahan",
      desc: "Due diligence sertifikat, sengketa batas tanah, pengurusan HGB/HGU, dan balik nama sertifikat secara menyeluruh.",
      outcome: "Kepastian hukum atas aset properti Anda.",
    },
  ];

  // Data Alur Kerja
  const steps = [
    {
      num: "01",
      title: "Konsultasi Awal",
      desc: "Mendengarkan dan memahami secara detail permasalahan hukum yang Anda hadapi untuk menentukan langkah hukum yang paling efektif.",
    },
    {
      num: "02",
      title: "Perencanaan Strategi",
      desc: "Melakukan riset hukum mendalam dan menyusun langkah-langkah strategis yang paling efektif untuk kasus Anda.",
    },
    {
      num: "03",
      title: "Pelaksanaan & Pendampingan",
      desc: "Mendampingi Anda dalam setiap proses hukum, mulai dari penyusunan dokumen hingga representasi di pengadilan.",
    },
    {
      num: "04",
      title: "Evaluasi & Penyelesaian",
      desc: "Memberikan laporan progres secara rutin dan memastikan perkara diselesaikan dengan hasil yang optimal dan dokumentasi lengkap.",
    },
  ];

  return (
    <main>
      {/* 1. HERO SECTION */}
      <section className="bg-gradient-hero relative flex min-h-[90vh] items-center justify-center overflow-hidden">
        <div className="bg-accent/20 animate-float absolute top-20 left-10 h-32 w-32 rounded-full blur-3xl" />
        <div
          className="bg-accent/10 animate-float absolute right-10 bottom-20 h-40 w-40 rounded-full blur-3xl"
          style={{ animationDelay: "1s" }}
        />

        <Container className="relative z-10 py-16 text-center">
          <h1 className="animate-fade-in-up mb-4 font-serif text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            Yulin Law Office
            <span className="gradient-text-gold mt-3 ml-2 inline-block text-4xl font-bold sm:text-5xl lg:text-6xl">
              & Partner
            </span>
            <span className="gradient-text-gold mt-3 block text-2xl sm:text-3xl">
              Advocate & Legal Consultant
            </span>
          </h1>
          <p
            className="animate-fade-in-up mx-auto mb-8 max-w-2xl text-lg text-neutral-300 sm:text-xl"
            style={{ animationDelay: "0.2s" }}
          >
            Saya adalah advokat dan pendiri Yulin Law Office yang berkomitmen
            memberikan layanan hukum secara profesional, berintegritas, dan
            berorientasi pada kepentingan terbaik klien. Saya berfokus pada
            bidang Pengangkatan Anak (Adopsi), Hukum Keluarga, Hukum Perdata,
            dan Hukum Pertanahan. Saya memberikan pendampingan hukum yang
            menyeluruh, mulai dari konsultasi, penyusunan dokumen, hingga
            penyelesaian perkara di pengadilan maupun di luar pengadilan. Setiap
            penanganan perkara dilakukan dengan mengedepankan kepastian hukum,
            kerahasiaan, dan solusi yang tepat.
          </p>
          <div
            className="animate-fade-in-up flex flex-col justify-center gap-4 sm:flex-row"
            style={{ animationDelay: "0.4s" }}
          >
            <Link href="/kontak">
              <Button
                size="lg"
                className="btn-gradient-gold shadow-accent/20 px-8 text-white shadow-lg"
              >
                Konsultasi Gratis
              </Button>
            </Link>
            <Link href="/layanan">
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 px-8 text-white hover:bg-white/10"
              >
                Pelajari Layanan
              </Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* 2. STATISTIK SECTION (BARU! - Untuk membangun kepercayaan instan) */}
      <section
        ref={statsRef}
        className={`bg-primary py-12 text-white transition-all duration-700 ease-out ${
          statsInView ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
        }`}
      >
        <Container>
          <div className="grid grid-cols-3 gap-8 text-center md:grid-cols-3">
            {[
              { value: "3+", label: "Tahun Pengalaman" },
              { value: "20+", label: "Kasus Ditangani" },
              { value: "98%", label: "Tingkat Kepuasan" },
            ].map((stat, i) => (
              <div key={i} className="space-y-1">
                <p className="gradient-text-gold font-serif text-3xl font-bold md:text-4xl">
                  {stat.value}
                </p>
                <p className="text-sm tracking-wider text-neutral-300 uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. TRUST / FOUNDER SECTION */}
      <section
        ref={trustRef}
        className={`border-y border-neutral-200 bg-neutral-50 py-12 transition-all duration-700 ease-out ${
          trustInView ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
        }`}
      >
        <Container>
          <div className="mb-10 flex flex-col items-center gap-6 rounded-xl border border-neutral-200 bg-white p-6 shadow-sm md:flex-row">
            <div className="border-accent h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 shadow-lg">
              <img
                src="/foto-yulin.png"
                alt="Komang Yuliantari, S.H. - Founder Yulin Law Office"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="text-center md:text-left">
              <p className="mb-2 text-lg text-neutral-700 italic">
                &ldquo;Kepastian hukum untuk ketenangan hidup. Kami tidak
                sekadar menyelesaikan perkara, tetapi merancang perlindungan
                utuh bagi keluarga, aset, dan masa depan Anda.&rdquo;
              </p>
              <p className="text-primary font-semibold">
                Komang Yuliantari, S.H.
              </p>
              <p className="text-sm text-neutral-500">
                Founder & Managing Partner
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 text-center sm:grid-cols-3">
            {[
              { icon: ShieldCheck, label: "Anggota Resmi PERADI" },
              { icon: Lock, label: "Kerahasiaan Data Klien Terjamin" },
              {
                icon: Briefcase,
                label: "Spesialis Hukum Keluarga & Pertanahan",
              },
            ].map((b, i) => (
              <div
                key={i}
                className="flex items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-white p-4 transition hover:shadow-md"
              >
                <b.icon className="text-accent h-5 w-5" />
                <span className="text-sm font-medium text-neutral-700">
                  {b.label}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. PRACTICE AREAS (Dengan ICON EMAS ELEGAN) */}
      <section
        ref={servicesRef}
        className={`bg-white py-16 transition-all delay-100 duration-700 ease-out ${
          servicesInView
            ? "translate-y-0 opacity-100"
            : "translate-y-12 opacity-0"
        }`}
      >
        <Container>
          <div className="mb-10 text-center">
            <h2 className="text-primary mb-3 font-serif text-3xl font-bold">
              Layanan Hukum
            </h2>
            <p className="mx-auto max-w-2xl text-neutral-600">
              Berikut adalah bidang-bidang hukum yang menjadi fokus
              pendampingan:
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div
                key={s.title}
                className={`group card-hover-lift relative flex flex-col rounded-xl border bg-white p-6 shadow-sm transition-all duration-300 ${
                  s.isFeatured
                    ? "border-2 border-amber-400 shadow-lg hover:shadow-xl"
                    : "border-neutral-200 hover:shadow-md"
                }`}
              >
                {/* Badge Emas untuk Layanan Unggulan */}
                {s.isFeatured && (
                  <div className="bg-accent absolute -top-3 right-4 rounded-full px-3 py-1 text-xs font-bold text-white shadow-md">
                    ✨ Layanan Unggulan
                  </div>
                )}

                {/* Ikon */}
                <div
                  className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl border-2 transition-all duration-300 ${
                    s.isFeatured
                      ? "border-amber-400 bg-amber-50 text-amber-600"
                      : "border-accent bg-accent/5 text-accent"
                  }`}
                >
                  <s.icon size={28} strokeWidth={1.5} />
                </div>

                {/* Judul */}
                <h3
                  className={`mb-2 text-lg font-semibold ${
                    s.isFeatured ? "text-amber-700" : "text-primary"
                  }`}
                >
                  {s.title}
                </h3>

                {/* Deskripsi */}
                <p className="mb-4 flex-1 text-sm text-neutral-600">{s.desc}</p>

                {/* Outcome */}
                <div
                  className={`flex items-center text-sm font-medium ${
                    s.isFeatured ? "text-amber-600" : "text-accent"
                  }`}
                >
                  <CheckCircle2 size={16} className="mr-1.5" />
                  {s.outcome}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. HOW WE WORK */}
      <section
        ref={stepsRef}
        className={`bg-neutral-50 py-16 transition-all delay-200 duration-700 ease-out ${
          stepsInView ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
        }`}
      >
        <Container>
          <div className="mb-10 text-center">
            <h2 className="text-primary mb-3 font-serif text-3xl font-bold">
              Alur Pendampingan Hukum
            </h2>
            <p className="mx-auto max-w-xl text-neutral-600">
              Langkah-langkah terstruktur yang dirancang agar Anda selalu
              mendapatkan kejelasan terkait progres perkara dan transparansi
              biaya di setiap tahap.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.num}
                className="relative rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition-transform hover:-translate-y-1"
              >
                <div className="bg-gradient-gold absolute -top-3 -left-3 flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-white shadow-md">
                  {step.num}
                </div>
                <h4 className="text-primary mt-1 mb-2 font-semibold">
                  {step.title}
                </h4>
                <p className="text-sm leading-relaxed text-neutral-600">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. FINAL CTA */}
      <section
        ref={ctaRef}
        className={`bg-gradient-overlay py-16 text-white transition-all duration-700 ease-out ${
          ctaInView ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
        }`}
      >
        <Container className="text-center">
          <h2 className="mb-3 font-serif text-3xl font-bold">
            Siap Lindungi Hak & Bisnis Anda?
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-neutral-300">
            Konsultasi awal gratis. Pilih saluran yang paling nyaman untuk Anda:
          </p>
          <div className="mb-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="https://wa.me/6285738942185"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gradient-gold inline-flex items-center gap-2 rounded-lg px-6 py-3 font-semibold text-white shadow-lg"
            >
              <MessageCircle size={18} /> Chat WhatsApp
            </a>
            <a
              href="tel:+6285738942185"
              className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-6 py-3 font-semibold transition hover:bg-white/20"
            >
              <Phone size={18} /> Telepon Kantor
            </a>
            <Link
              href="/kontak"
              className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-6 py-3 font-semibold transition hover:bg-white/10"
            >
              <Mail size={18} /> Isi Formulir
            </Link>
          </div>
          <p className="flex items-start justify-center gap-1 text-xs text-neutral-400">
            <Clock size={12} className="mt-0.5 shrink-0" />
            <span>
              Respons dalam 1x24 jam • 🔒 Dilindungi Attorney-Client Privilege
            </span>
          </p>
        </Container>
      </section>
    </main>
  );
}
