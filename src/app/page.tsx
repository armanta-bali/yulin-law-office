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
    { num: "01", title: "Konsultasi & Asesmen", desc: "Diskusi mendalam untuk memetakan fakta, risiko, & tujuan hukum Anda." },
    { num: "02", title: "Riset & Strategi", desc: "Analisis yurisprudensi, due diligence, & penyusunan opsi hukum terbaik." },
    { num: "03", title: "Eksekusi Hukum", desc: "Implementasi dokumen, negosiasi, atau representasi di forum hukum." },
    { num: "04", title: "Monitoring & Evaluasi", desc: "Update progres berkala, penyesuaian strategi, & dokumentasi lengkap." },
  ];

  return (
    <main>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-hero">
        <div className="absolute top-20 left-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />

        <Container className="relative z-10 text-center py-16">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 animate-fade-in-up">
            Yulin Law Office
            <span className="block gradient-text-gold text-2xl sm:text-3xl mt-3">
              Advocat & Legal Konsultan
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-neutral-300 max-w-2xl mx-auto mb-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Mitra hukum strategis yang mengutamakan pendekatan proaktif, transparan, 
            dan berorientasi pada penyelesaian nyata. Kami melindungi aset dan kepentingan bisnis Anda dengan integritas tinggi.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <Link href="/kontak">
              <Button size="lg" className="btn-gradient-gold text-white px-8 shadow-lg shadow-accent/20">
                Konsultasi Gratis
              </Button>
            </Link>
            <Link href="/layanan">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 px-8">
                Pelajari Layanan
              </Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* 2. STATISTIK SECTION (BARU! - Untuk membangun kepercayaan instan) */}
      <section 
        ref={statsRef}
        className={`py-12 bg-primary text-white transition-all duration-700 ease-out ${
          statsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "4+", label: "Tahun Pengalaman" },
              { value: "20+", label: "Kasus Ditangani" },
              { value: "98%", label: "Tingkat Kepuasan" },
              { value: "10+", label: "Klien Korporat" },
            ].map((stat, i) => (
              <div key={i} className="space-y-1">
                <p className="text-3xl md:text-4xl font-bold gradient-text-gold font-serif">{stat.value}</p>
                <p className="text-sm text-neutral-300 uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. TRUST / FOUNDER SECTION */}
      <section
        ref={trustRef}
        className={`py-12 bg-neutral-50 border-y border-neutral-200 transition-all duration-700 ease-out ${
          trustInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <Container>
          <div className="flex flex-col md:flex-row items-center gap-6 mb-10 p-6 bg-white rounded-xl border border-neutral-200 shadow-sm">
            <div className="h-20 w-20 rounded-full overflow-hidden border-2 border-accent shrink-0 shadow-lg">
  <img 
    src="/foto-yulin.png" 
    alt="Komang Yuliantari, S.H. - Founder Yulin Law Office" 
    className="h-full w-full object-cover"
  />
</div>
            <div className="text-center md:text-left">
              <p className="text-lg italic text-neutral-700 mb-2">
                &ldquo;Hukum bukan penghalang bisnis, melainkan fondasi pertumbuhan yang aman. Kami hadir untuk menerjemahkan regulasi menjadi strategi yang melindungi hak Anda.&rdquo;
              </p>
              <p className="font-semibold text-primary">Komang Yuliantari, S.H.</p>
              <p className="text-sm text-neutral-500">Founder & Managing Partner • Anggota PERADI</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            {[
              { icon: ShieldCheck, label: "Terdaftar di PERADI & Kemenkumham" },
              { icon: Award, label: "ISO 27001 Certified (Keamanan Data)" },
              { icon: Users, label: "Dipercaya 50+ Korporasi & UMKM" },
            ].map((b, i) => (
              <div key={i} className="flex items-center justify-center gap-2 p-4 bg-white rounded-lg border border-neutral-200 hover:shadow-md transition">
                <b.icon className="h-5 w-5 text-accent" />
                <span className="text-sm font-medium text-neutral-700">{b.label}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. PRACTICE AREAS (Dengan ICON EMAS ELEGAN) */}
      <section
        ref={servicesRef}
        className={`py-16 bg-white transition-all duration-700 ease-out delay-100 ${
          servicesInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <Container>
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl font-bold text-primary mb-3">
              Bidang Praktik Kami
            </h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">
              Solusi hukum strategis yang disesuaikan dengan kompleksitas masalah nyata yang Anda hadapi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div key={s.title} className="group card-hover-lift p-6 bg-white rounded-xl border border-neutral-200 shadow-sm flex flex-col">
                {/* UBAHAN BESAR: Ikon Emas Elegan (Outline) */}
                <div className="h-10 w-10 rounded-xl border-2 border-accent flex items-center justify-center text-accent mb-4 bg-accent/5 transition-all duration-300">
                  <s.icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold text-primary mb-2">{s.title}</h3>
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

      {/* 5. HOW WE WORK */}
      <section
        ref={stepsRef}
        className={`py-16 bg-neutral-50 transition-all duration-700 ease-out delay-200 ${
          stepsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <Container>
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl font-bold text-primary mb-3">Alur Kerja Transparan</h2>
            <p className="text-neutral-600 max-w-xl mx-auto">
              Pendekatan terstruktur agar Anda selalu tahu progres & biaya hukum di setiap tahap.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => (
              <div key={step.num} className="relative bg-white p-6 rounded-xl border border-neutral-200 shadow-sm hover:-translate-y-1 transition-transform">
                <div className="absolute -top-3 -left-3 h-8 w-8 bg-gradient-gold text-white flex items-center justify-center font-bold text-sm rounded-full shadow-md">
                  {step.num}
                </div>
                <h4 className="font-semibold text-primary mb-2 mt-1">{step.title}</h4>
                <p className="text-sm text-neutral-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. FINAL CTA */}
      <section
        ref={ctaRef}
        className={`py-16 bg-gradient-overlay text-white transition-all duration-700 ease-out ${
          ctaInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <Container className="text-center">
          <h2 className="font-serif text-3xl font-bold mb-3">Siap Lindungi Hak & Bisnis Anda?</h2>
          <p className="text-neutral-300 max-w-xl mx-auto mb-8">
            Konsultasi awal gratis. Pilih saluran yang paling nyaman untuk Anda:
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
            <a href="https://wa.me/6285738942185" target="_blank" rel="noopener noreferrer" className="btn-gradient-gold px-6 py-3 rounded-lg text-white font-semibold inline-flex items-center gap-2 shadow-lg">
              <MessageCircle size={18} /> Chat WhatsApp
            </a>
            <a href="tel:+6285738942185" className="px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 font-semibold inline-flex items-center gap-2 transition">
              <Phone size={18} /> Telepon Kantor
            </a>
            <Link href="/kontak" className="px-6 py-3 rounded-lg border border-white/40 hover:bg-white/10 font-semibold inline-flex items-center gap-2 transition">
              <Mail size={18} /> Isi Form Inquiry
            </Link>
          </div>
          <p className="text-xs text-neutral-400 flex items-center justify-center gap-1">
            <Clock size={12} /> Respons dalam 1x24 jam • 🔒 Dilindungi Attorney-Client Privilege
          </p>
        </Container>
      </section>
    </main>
  );
}