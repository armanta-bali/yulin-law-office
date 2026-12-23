// src/app/page.tsx
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import Image from "next/image";
import {
  Scale,
  FileText,
  Landmark,
  ShieldCheck,
  MessageCircle,
  Phone,
  Mail,
  CheckCircle2,
  Lock,
  Heart,
  Users,
} from "lucide-react";

const services = [
  {
    icon: Heart,
    title: "Pengangkatan Anak (Adopsi)",
    desc: "Pendampingan adopsi, mulai dari verifikasi persyaratan, penetapan pengadilan, hingga dokumen kependudukan anak.",
    outcome: "Legalitas adopsi yang jelas",
    featured: true,
  },
  {
    icon: Users,
    title: "Hukum Keluarga",
    desc: "Perceraian, hak asuh anak, harta gono-gini, dan perjanjian pranikah dengan pendekatan yang empatik.",
    outcome: "Perlindungan hak keluarga",
  },
  {
    icon: Scale,
    title: "Hukum Perdata",
    desc: "Sengketa kontrak, wanprestasi, dan perbuatan melawan hukum, di dalam maupun di luar pengadilan.",
    outcome: "Kepastian hukum perdata",
  },
  {
    icon: Landmark,
    title: "Hukum Pertanahan",
    desc: "Pemeriksaan sertifikat, sengketa batas tanah, pengurusan HGB/HGU, dan balik nama.",
    outcome: "Kepastian atas aset tanah",
  },
];

const steps = [
  ["Konsultasi awal", "Kami mendengarkan dan memahami permasalahan Anda."],
  [
    "Perencanaan strategi",
    "Kami meneliti dasar hukum dan menyusun langkah untuk perkara Anda.",
  ],
  ["Pendampingan", "Dari penyusunan dokumen hingga perwakilan di pengadilan."],
  [
    "Penyelesaian",
    "Anda menerima laporan perkembangan dan dokumentasi lengkap.",
  ],
];

const badges = [
  { icon: ShieldCheck, label: "Anggota Resmi PERADI" },
  { icon: Lock, label: "Kerahasiaan Klien Dijaga" },
  { icon: FileText, label: "Fokus Hukum Keluarga & Pertanahan" },
];

export default function HomePage() {
  return (
    <>
      <section className="bg-gradient-hero flex min-h-[80vh] items-center justify-center">
        <Container className="py-16 text-center">
          <h1 className="mb-4 font-serif text-4xl font-bold text-white sm:text-5xl">
            Pengacara di Tabanan, Bali
            <span className="gradient-text-gold mt-3 block text-2xl sm:text-3xl">
              Yulin Law Office &amp; Partner
            </span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-neutral-300">
            Pendampingan pengangkatan anak, hukum keluarga, perdata, dan
            pertanahan, dari konsultasi hingga penyelesaian perkara.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/kontak"
              className="btn-gradient-gold rounded-lg px-8 py-3 font-semibold text-white"
            >
              Konsultasi Gratis
            </Link>
            <Link
              href="/layanan"
              className="rounded-lg border border-white/30 px-8 py-3 text-white hover:bg-white/10"
            >
              Pelajari Layanan
            </Link>
          </div>
        </Container>
      </section>

      <Reveal>
        <section className="bg-primary py-12 text-white">
          <Container>
            <div className="grid grid-cols-2 gap-8 text-center">
              {[
                ["3+", "Tahun pengalaman"],
                ["20+", "Kasus ditangani"],
              ].map(([value, label]) => (
                <div key={label}>
                  <p className="gradient-text-gold font-serif text-4xl font-bold">
                    {value}
                  </p>
                  <p className="text-sm text-neutral-300">{label}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      </Reveal>

      <Reveal>
        <section className="border-y border-neutral-200 bg-neutral-50 py-12">
          <Container>
            <div className="mb-8 flex flex-col items-center gap-6 rounded-xl border border-neutral-200 bg-white p-6 md:flex-row">
              <Image
                width={80}
                height={80}
                src="/foto-yulin.png"
                alt="Komang Yuliantari, S.H., pendiri Yulin Law Office"
                className="border-accent h-20 w-20 shrink-0 rounded-full border-2 object-cover"
              />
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
                  Founder &amp; Managing Partner
                </p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {badges.map((b) => (
                <div
                  key={b.label}
                  className="flex items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-white p-4"
                >
                  <b.icon className="text-accent h-5 w-5" />
                  <span className="text-sm font-medium">{b.label}</span>
                </div>
              ))}
            </div>
          </Container>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-white py-16">
          <Container>
            <h2 className="text-primary mb-10 text-center font-serif text-3xl font-bold">
              Layanan Hukum
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {services.map((s) => (
                <div
                  key={s.title}
                  className={`flex flex-col rounded-xl border bg-white p-6 ${s.featured ? "border-2 border-amber-400 shadow-lg" : "border-neutral-200 shadow-sm"}`}
                >
                  <s.icon
                    size={28}
                    strokeWidth={1.5}
                    className="text-accent mb-4"
                  />
                  <h3 className="text-primary mb-2 text-lg font-semibold">
                    {s.title}
                  </h3>
                  <p className="mb-4 flex-1 text-sm text-neutral-600">
                    {s.desc}
                  </p>
                  <p className="text-accent flex items-center gap-1.5 text-sm font-medium">
                    <CheckCircle2 size={16} className="shrink-0" />
                    {s.outcome}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-neutral-50 py-16">
          <Container>
            <h2 className="text-primary mb-10 text-center font-serif text-3xl font-bold">
              Alur Pendampingan Hukum
            </h2>
            <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map(([title, desc], i) => (
                <li
                  key={title}
                  className="rounded-xl border border-neutral-200 bg-white p-6"
                >
                  <h3 className="text-primary mb-2 font-semibold">
                    {i + 1}. {title}
                  </h3>
                  <p className="text-sm text-neutral-600">{desc}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-gradient-overlay py-16 text-white">
          <Container className="text-center">
            <h2 className="mb-3 font-serif text-3xl font-bold">
              Butuh Pendampingan Hukum?
            </h2>
            <p className="mb-8 text-neutral-300">
              Konsultasi awal gratis. Pilih cara yang paling nyaman untuk Anda.
            </p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="https://wa.me/6285738942185"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gradient-gold inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 font-semibold text-white"
              >
                <MessageCircle size={18} /> Chat WhatsApp
              </a>
              <a
                href="tel:+6285738942185"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white/10 px-6 py-3 font-semibold hover:bg-white/20"
              >
                <Phone size={18} /> Telepon Kantor
              </a>
              <Link
                href="/kontak"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 px-6 py-3 font-semibold hover:bg-white/10"
              >
                <Mail size={18} /> Isi Formulir
              </Link>
            </div>
          </Container>
        </section>
      </Reveal>
    </>
  );
}
