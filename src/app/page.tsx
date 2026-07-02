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
  Award,
  Users,
  MessageCircle,
  Phone,
  Mail,
  CheckCircle2,
  Clock,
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
      icon: Scale,
      title: "Sengketa Bisnis & Kontrak",
      desc: "Penyelesaian wanprestasi, sengketa kontrak, dan negosiasi komersial yang kompleks.",
      outcome: "Amankan aset & hentikan kerugian finansial.",
    },
    {
      icon: Building2,
      title: "Litigasi & Pertahanan Hukum",
      desc: "Representasi agresif dan terukur di pengadilan negeri, arbitrase, dan forum peradilan lainnya.",
      outcome: "Strategi litigation transparan & berorientasi hasil.",
    },
    {
      icon: FileText,
      title: "Hukum Ketenagakerjaan",
      desc: "Audit kepatuhan, penyusunan PKWT/PKWTT, & pendampingan perselisihan hubungan industrial.",
      outcome: "Kepatuhan UU Cipta Kerja & mitigasi risiko SDM.",
    },
    {
      icon: Landmark,
      title: "Sengketa Tanah & Properti",
      desc: "Due diligence sertifikat, sengketa batas warisan, & pengurusan HGB/HGU secara menyeluruh.",
      outcome: "Kepastian hukum atas aset properti & investasi Anda.",
    },
  ];

  // Data Alur Kerja
  const steps = [
    {
      num: "01",
      title: "Konsultasi & Asesmen",
      desc: "Diskusi mendalam untuk memetakan fakta, risiko, & tujuan hukum Anda.",
    },
    {
      num: "02",
      title: "Riset & Strategi",
      desc: "Analisis yurisprudensi, due diligence, & penyusunan opsi hukum terbaik.",
    },
    {
      num: "03",
      title: "Eksekusi Hukum",
      desc: "Implementasi dokumen, negosiasi, atau representasi di forum hukum.",
    },
    {
      num: "04",
      title: "Monitoring & Evaluasi",
      desc: "Update progres berkala, penyesuaian strategi, & dokumentasi lengkap.",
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
            <span className="gradient-text-gold mt-3 inline-block text-4xl font-bold sm:text-5xl lg:text-6xl">
              & Partner
            </span>
            <span className="gradient-text-gold mt-3 block text-2xl sm:text-3xl">
              Advocat & Legal Konsultan
            </span>
          </h1>
          <p
            className="animate-fade-in-up mx-auto mb-8 max-w-2xl text-lg text-neutral-300 sm:text-xl"
            style={{ animationDelay: "0.2s" }}
          >
            Mitra hukum strategis yang mengutamakan pendekatan proaktif,
            transparan, dan berorientasi pada penyelesaian nyata. Kami
            melindungi aset dan kepentingan bisnis Anda dengan integritas
            tinggi.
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
          <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
            {[
              { value: "4+", label: "Tahun Pengalaman" },
              { value: "20+", label: "Kasus Ditangani" },
              { value: "98%", label: "Tingkat Kepuasan" },
              { value: "10+", label: "Klien Korporat" },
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
                &ldquo;Hukum bukan penghalang bisnis, melainkan fondasi
                pertumbuhan yang aman. Kami hadir untuk menerjemahkan regulasi
                menjadi strategi yang melindungi hak Anda.&rdquo;
              </p>
              <p className="text-primary font-semibold">
                Komang Yuliantari, S.H.
              </p>
              <p className="text-sm text-neutral-500">
                Founder & Managing Partner • Anggota PERADI
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 text-center sm:grid-cols-3">
            {[
              { icon: ShieldCheck, label: "Terdaftar di PERADI & Kemenkumham" },
              { icon: Award, label: "ISO 27001 Certified (Keamanan Data)" },
              { icon: Users, label: "Dipercaya 50+ Korporasi & UMKM" },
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
              Bidang Praktik Kami
            </h2>
            <p className="mx-auto max-w-2xl text-neutral-600">
              Solusi hukum strategis yang disesuaikan dengan kompleksitas
              masalah nyata yang Anda hadapi.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div
                key={s.title}
                className="group card-hover-lift flex flex-col rounded-xl border border-neutral-200 bg-white p-6 shadow-sm"
              >
                {/* UBAHAN BESAR: Ikon Emas Elegan (Outline) */}
                <div className="border-accent text-accent bg-accent/5 mb-4 flex h-10 w-10 items-center justify-center rounded-xl border-2 transition-all duration-300">
                  <s.icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-primary mb-2 text-lg font-semibold">
                  {s.title}
                </h3>
                <p className="mb-4 flex-1 text-sm text-neutral-600">{s.desc}</p>
                <div className="text-accent flex items-center text-sm font-medium">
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
              Alur Kerja Transparan
            </h2>
            <p className="mx-auto max-w-xl text-neutral-600">
              Pendekatan terstruktur agar Anda selalu tahu progres & biaya hukum
              di setiap tahap.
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
              <Mail size={18} /> Isi Form Inquiry
            </Link>
          </div>
          <p className="flex items-center justify-center gap-1 text-xs text-neutral-400">
            <Clock size={12} /> Respons dalam 1x24 jam • 🔒 Dilindungi
            Attorney-Client Privilege
          </p>
        </Container>
      </section>
    </main>
  );
}
