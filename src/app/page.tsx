// src/app/page.tsx
"use client"; // ⚠️ WAJIB: Harus di baris paling atas karena kita pakai hook (useInView)

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useInView } from "@/hooks/useInView"; // Import hook custom kita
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
  // 🎯 1. SETUP HOOK ANIMASI (Letakkan di dalam fungsi komponen, sebelum return)
  // Kita buat ref untuk setiap section yang ingin dianimasikan
  const [trustRef, trustInView] = useInView<HTMLDivElement>();
  const [servicesRef, servicesInView] = useInView<HTMLDivElement>();
  const [stepsRef, stepsInView] = useInView<HTMLDivElement>();
  const [ctaRef, ctaInView] = useInView<HTMLDivElement>();

  // Data Layanan
  const services = [
    {
      icon: Scale,
      title: "Sengketa Bisnis & Kontrak",
      desc: "Penyelesaian wanprestasi, pembatalan perjanjian, dan sengketa mitra dagang.",
      outcome: "Amankan aset & hentikan kerugian.",
    },
    {
      icon: Building2,
      title: "Gugatan & Pertahanan Hukum",
      desc: "Representasi di pengadilan negeri, PTUN, atau arbitrase untuk klaim perdata/pidana.",
      outcome: "Strategi litigation terukur & transparan.",
    },
    {
      icon: FileText,
      title: "PHK & Hubungan Industrial",
      desc: "Audit kepatuhan, penyusunan PKWT/PKWTT, & pendampingan perselisihan pekerja.",
      outcome: "Kepatuhan UU Cipta Kerja & mitigasi risiko.",
    },
    {
      icon: Landmark,
      title: "Sengketa Tanah & Properti",
      desc: "Due diligence sertifikat, sengketa batas warisan, & pengurusan HGB/HGU.",
      outcome: "Kepastian hukum atas aset properti Anda.",
    },
  ];

  // Data Alur Kerja
  const steps = [
    {
      num: "01",
      title: "Konsultasi Awal",
      desc: "Diskusi mendalam untuk memahami tujuan, risiko, & konteks bisnis Anda.",
    },
    {
      num: "02",
      title: "Analisis & Strategi",
      desc: "Riset regulasi, due diligence, & penyusunan opsi hukum terbaik.",
    },
    {
      num: "03",
      title: "Eksekusi & Pendampingan",
      desc: "Implementasi dokumen, negosiasi, atau representasi di forum hukum.",
    },
    {
      num: "04",
      title: "Monitoring & Evaluasi",
      desc: "Update berkala, penyesuaian strategi, & dokumentasi lengkap.",
    },
  ];

  return (
    <main>
      {/* 1. HERO SECTION (Tanpa animasi scroll, muncul langsung) */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-hero">
        {/* Floating Decorative Blobs */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />

        <Container className="relative z-10 text-center py-16">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 animate-fade-in-up">
            Yulin Law Office
            <span className="block gradient-text-gold text-2xl sm:text-3xl mt-3">
              Advocat & Legal Konsultan
            </span>
          </h1>
          <p
            className="text-lg sm:text-xl text-neutral-300 max-w-2xl mx-auto mb-8 animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            Mitra hukum terpercaya dengan pendekatan profesional, transparan,
            dan berorientasi pada hasil nyata bagi korporasi maupun individu.
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            <Link href="/kontak">
              <Button size="lg" className="btn-gradient-gold text-white px-8">
                Konsultasi Gratis
              </Button>
            </Link>
            <Link href="/layanan">
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 px-8"
              >
                Pelajari Layanan
              </Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* 2. TRUST / FOUNDER SECTION (Dengan Animasi Scroll) */}
      {/* ⚠️ Perhatikan: kita tambahkan ref={trustRef} dan className dinamis */}
      <section
        ref={trustRef}
        className={`py-12 bg-neutral-50 border-y border-neutral-200 transition-all duration-700 ease-out ${
          trustInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <Container>
          <div className="flex flex-col md:flex-row items-center gap-6 mb-10 p-6 bg-white rounded-xl border border-neutral-200 shadow-sm">
            <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center text-white font-serif text-2xl font-bold flex-shrink-0">
              KY
            </div>
            <div className="text-center md:text-left">
              <p className="text-lg italic text-neutral-700 mb-2">
                &ldquo;Hukum bukan penghalang bisnis, melainkan fondasi
                pertumbuhan yang aman. Kami hadir untuk menerjemahkan regulasi
                menjadi strategi yang melindungi hak Anda.&rdquo;
              </p>
              <p className="font-semibold text-primary">
                Komang Yuliantari, S.H.
              </p>
              <p className="text-sm text-neutral-500">
                Founder & Managing Partner • Anggota PERADI
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            {[
              { icon: ShieldCheck, label: "Terdaftar di PERADI & Kemenkumham" },
              { icon: Award, label: "ISO 27001 Certified (Keamanan Data)" },
              { icon: Users, label: "Dipercaya 50+ Korporasi & UMKM" },
            ].map((b, i) => (
              <div
                key={i}
                className="flex items-center justify-center gap-2 p-4 bg-white rounded-lg border border-neutral-200 hover:shadow-md transition"
              >
                <b.icon className="h-5 w-5 text-accent" />
                <span className="text-sm font-medium text-neutral-700">
                  {b.label}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. PRACTICE AREAS (Dengan Animasi Scroll) */}
      {/* ⚠️ Perhatikan: kita tambahkan ref={servicesRef} */}
      <section
        ref={servicesRef}
        className={`py-16 bg-white transition-all duration-700 ease-out delay-100 ${
          servicesInView
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-12"
        }`}
      >
        <Container>
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl font-bold text-primary mb-3">
              Bidang Praktik Kami
            </h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">
              Solusi hukum yang disesuaikan dengan masalah nyata yang Anda
              hadapi.
            </p>
            <div className="flex flex-wrap gap-2 mt-4 justify-center">
              {[
                "Saya Digugat",
                "Urus Izin/Tanah",
                "Masalah Karyawan",
                "Review Kontrak",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-neutral-100 text-xs text-neutral-600 rounded-full cursor-default hover:bg-primary hover:text-white transition"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="card-hover-lift p-6 bg-white rounded-xl border border-neutral-200 shadow-sm flex flex-col"
              >
                <div className="h-12 w-12 rounded-lg bg-gradient-gold flex items-center justify-center text-white mb-4">
                  <s.icon size={24} />
                </div>
                <h3 className="text-lg font-semibold text-primary mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-neutral-600 mb-4 flex-1">{s.desc}</p>
                <div className="flex items-center text-accent font-medium text-sm">
                  <CheckCircle2 size={16} className="mr-1.5" />
                  {s.outcome}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. HOW WE WORK (Dengan Animasi Scroll) */}
      {/* ⚠️ Perhatikan: kita tambahkan ref={stepsRef} */}
      <section
        ref={stepsRef}
        className={`py-16 bg-neutral-50 transition-all duration-700 ease-out delay-200 ${
          stepsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <Container>
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl font-bold text-primary mb-3">
              Alur Kerja Transparan
            </h2>
            <p className="text-neutral-600 max-w-xl mx-auto">
              Pendekatan terstruktur agar Anda selalu tahu progres & biaya hukum
              di setiap tahap.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => (
              <div
                key={step.num}
                className="relative bg-white p-6 rounded-xl border border-neutral-200 shadow-sm hover:-translate-y-1 transition-transform"
              >
                <div className="absolute -top-3 -left-3 h-8 w-8 bg-accent text-white flex items-center justify-center font-bold text-sm rounded-full shadow-md">
                  {step.num}
                </div>
                <h4 className="font-semibold text-primary mb-2 mt-1">
                  {step.title}
                </h4>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. FINAL CTA (Dengan Animasi Scroll) */}
      {/* ⚠️ Perhatikan: kita tambahkan ref={ctaRef} */}
      <section
        ref={ctaRef}
        className={`py-16 bg-gradient-overlay text-white transition-all duration-700 ease-out ${
          ctaInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <Container className="text-center">
          <h2 className="font-serif text-3xl font-bold mb-3">
            Siap Lindungi Hak & Bisnis Anda?
          </h2>
          <p className="text-neutral-300 max-w-xl mx-auto mb-8">
            Konsultasi awal gratis. Pilih saluran yang paling nyaman untuk Anda:
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
            <a
              href="https://wa.me/6281234567890?text=Halo%20Yulin%20Law%20Office,%20saya%20ingin%20konsultasi%20hukum."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gradient-gold px-6 py-3 rounded-lg text-white font-semibold inline-flex items-center gap-2"
            >
              <MessageCircle size={18} /> Chat WhatsApp
            </a>
            <a
              href="tel:+622155558888"
              className="px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 font-semibold inline-flex items-center gap-2 transition"
            >
              <Phone size={18} /> Telepon Kantor
            </a>
            <Link
              href="/kontak"
              className="px-6 py-3 rounded-lg border border-white/40 hover:bg-white/10 font-semibold inline-flex items-center gap-2 transition"
            >
              <Mail size={18} /> Isi Form Inquiry
            </Link>
          </div>
          <p className="text-xs text-neutral-400 flex items-center justify-center gap-1">
            <Clock size={12} /> Respons dalam 1x24 jam • 🔒 Dilindungi
            Attorney-Client Privilege
          </p>
        </Container>
      </section>
    </main>
  );
}
