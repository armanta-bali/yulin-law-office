// src/app/layanan/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { CheckCircle2, Heart, Users, Scale, Landmark } from "lucide-react";

export const metadata: Metadata = {
  title: "Layanan Adopsi, Keluarga, Perdata & Pertanahan",
  description:
    "Layanan hukum di Tabanan, Bali: pengangkatan anak, hukum keluarga, perdata, dan pertanahan.",
};

const services = [
  {
    id: "adopsi",
    icon: Heart,
    title: "Pengangkatan Anak (Adopsi)",
    desc: "Pendampingan proses adopsi sesuai ketentuan hukum, dengan mengutamakan kepentingan terbaik anak.",
    details: [
      "Konsultasi persyaratan dan prosedur",
      "Penyusunan dokumen administrasi",
      "Pendampingan di Dinas Sosial dan instansi terkait",
      "Permohonan penetapan di pengadilan",
      "Penjelasan akibat hukum, hak, dan kewajiban",
      "Pendampingan warga negara asing yang ingin mengadopsi anak di Indonesia",
    ],
  },
  {
    id: "keluarga",
    icon: Users,
    title: "Hukum Keluarga",
    desc: "Pendampingan urusan keluarga dengan pendekatan yang empatik.",
    details: [
      "Perceraian",
      "Hak asuh anak",
      "Harta bersama",
      "Perjanjian perkawinan",
    ],
  },
  {
    id: "perdata",
    icon: Scale,
    title: "Hukum Perdata",
    desc: "Penyelesaian sengketa di dalam maupun di luar pengadilan.",
    details: [
      "Sengketa kontrak",
      "Wanprestasi",
      "Perbuatan melawan hukum",
      "Mediasi dan negosiasi",
    ],
  },
  {
    id: "pertanahan",
    icon: Landmark,
    title: "Hukum Pertanahan",
    desc: "Membantu Anda memahami dan melindungi hak atas tanah.",
    details: [
      "Pemeriksaan sertifikat",
      "Sengketa batas dan kepemilikan",
      "HGB dan HGU",
      "Balik nama sertifikat",
    ],
  },
];

const faqs = [
  [
    "Berapa biaya konsultasi awal?",
    "Konsultasi awal selama 30 menit tidak dikenakan biaya.",
  ],
  [
    "Apakah harus datang ke kantor?",
    "Tidak harus. Konsultasi juga bisa lewat panggilan video.",
  ],
  [
    "Berapa lama proses perkara?",
    "Tergantung jenis dan kerumitan perkara. Perkiraan waktunya kami jelaskan di awal.",
  ],
  [
    "Apakah data saya dirahasiakan?",
    "Ya. Advokat wajib menjaga kerahasiaan informasi klien.",
  ],
];

export default function LayananPage() {
  return (
    <>
      <section className="bg-gradient-hero py-16 text-white sm:py-20">
        <Container className="text-center">
          <h1 className="mb-4 font-serif text-4xl font-bold sm:text-5xl">
            Layanan Hukum di Tabanan, Bali
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-neutral-300">
            Pengangkatan anak, hukum keluarga, perdata, dan pertanahan.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.id}
                id={s.id}
                className="flex scroll-mt-24 flex-col rounded-xl border border-neutral-200 bg-white p-6 shadow-sm"
              >
                <s.icon
                  size={32}
                  strokeWidth={1.5}
                  className="text-accent mb-4"
                />
                <h2 className="text-primary mb-2 font-serif text-2xl font-bold">
                  {s.title}
                </h2>
                <p className="mb-4 text-neutral-600">{s.desc}</p>
                <ul className="mb-6 flex-1 space-y-2">
                  {s.details.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2 text-sm text-neutral-700"
                    >
                      <CheckCircle2 className="text-accent mt-0.5 h-4 w-4 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/kontak"
                  className="border-primary text-primary hover:border-accent hover:text-accent rounded-lg border px-4 py-3 text-center font-semibold"
                >
                  Konsultasikan {s.title}
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section variant="muted">
        <Container className="max-w-3xl">
          <h2 className="text-primary mb-8 text-center font-serif text-3xl font-bold">
            Pertanyaan Umum
          </h2>
          <div className="space-y-3">
            {faqs.map(([q, a]) => (
              <details
                key={q}
                className="rounded-xl border border-neutral-200 bg-white p-5"
              >
                <summary className="text-primary cursor-pointer font-semibold">
                  {q}
                </summary>
                <p className="mt-3 text-sm text-neutral-600">{a}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-gradient-hero text-white">
        <Container className="max-w-3xl text-center">
          <h2 className="mb-4 font-serif text-3xl font-bold">
            Belum yakin layanan yang tepat?
          </h2>
          <p className="mb-8 text-neutral-200">
            Ceritakan masalah Anda pada konsultasi awal.
          </p>
          <Link
            href="/kontak"
            className="btn-gradient-gold inline-block rounded-lg px-8 py-3 font-semibold text-white"
          >
            Jadwalkan Konsultasi
          </Link>
        </Container>
      </Section>
    </>
  );
}
