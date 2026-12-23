// src/app/tentang/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Tentang Komang Yuliantari, S.H.",
  description:
    "Profil Yulin Law Office di Kediri, Tabanan, Bali, yang didirikan oleh advokat Komang Yuliantari, S.H.",
};

const values = [
  ["Integritas", "Kami menjelaskan peluang dan risiko perkara apa adanya."],
  ["Kerahasiaan", "Informasi klien dijaga sesuai kewajiban advokat."],
  ["Keterbukaan", "Rincian biaya dijelaskan sebelum pekerjaan dimulai."],
  ["Empati", "Urusan keluarga dan anak ditangani dengan hati-hati."],
];

export default function TentangPage() {
  return (
    <>
      <section className="bg-gradient-hero py-16 text-white sm:py-20">
        <Container className="text-center">
          <h1 className="mb-4 font-serif text-4xl font-bold sm:text-5xl">
            Tentang Yulin Law Office
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-neutral-300">
            Kantor advokat di Tabanan, Bali.
          </p>
        </Container>
      </section>

      <Section>
        <Container className="max-w-4xl">
          <div className="flex flex-col items-center gap-8 md:flex-row md:items-start">
            <Image
              width={160}
              height={160}
              src="/foto-yulin.png"
              alt="Komang Yuliantari, S.H., pendiri Yulin Law Office"
              className="border-accent h-40 w-40 shrink-0 rounded-full border-2 object-cover"
            />
            <div className="space-y-4 leading-relaxed text-neutral-700">
              <h2 className="text-primary font-serif text-2xl font-bold">
                Komang Yuliantari, S.H.
              </h2>
              <p>
                Komang Yuliantari, S.H. adalah advokat anggota PERADI dan
                pendiri Yulin Law Office. Ia mendampingi klien dalam
                pengangkatan anak, hukum keluarga, perdata, dan pertanahan.
              </p>
              <p>
                Setiap perkara dimulai dengan mendengarkan cerita Anda secara
                utuh. Setelah itu kami menjelaskan posisi hukum, pilihan
                langkah, risiko, dan biaya dengan bahasa yang mudah dipahami.
              </p>
              <p>
                Anda didampingi sejak konsultasi dan penyusunan dokumen hingga
                penyelesaian perkara, baik di dalam maupun di luar pengadilan.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section variant="muted">
        <Container>
          <h2 className="text-primary mb-8 text-center font-serif text-3xl font-bold">
            Nilai yang Kami Pegang
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(([title, desc]) => (
              <div
                key={title}
                className="rounded-xl border border-neutral-200 bg-white p-6"
              >
                <h3 className="text-primary mb-2 font-semibold">{title}</h3>
                <p className="text-sm text-neutral-600">{desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-gradient-hero text-white">
        <Container className="max-w-3xl text-center">
          <h2 className="mb-6 font-serif text-3xl font-bold">
            Butuh pendampingan hukum?
          </h2>
          <Link
            href="/kontak"
            className="btn-gradient-gold inline-block rounded-lg px-8 py-3 font-semibold text-white"
          >
            Hubungi Kami
          </Link>
        </Container>
      </Section>
    </>
  );
}
