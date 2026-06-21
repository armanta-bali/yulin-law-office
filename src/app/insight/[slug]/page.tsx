// src/app/insight/[slug]/page.tsx
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, Clock, ArrowLeft, Share2, BookOpen } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getPostBySlug } from "@/lib/posts";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Artikel Tidak Ditemukan | Yulin Law Office",
      description: "Halaman yang Anda cari tidak tersedia.",
    };
  }

  return {
    title: `${post.title} | Yulin Law Office`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: ["Tim Yulin Law Office"],
    },
  };
}

export default async function PostDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const formattedDate = new Date(post.date).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-gradient-hero text-white py-16 sm:py-20 overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />
        
        <Container className="relative z-10 max-w-4xl">
          <Link
            href="/insight"
            className="inline-flex items-center gap-2 text-sm text-neutral-300 hover:text-accent mb-6 transition-colors"
          >
            <ArrowLeft size={16} /> Kembali ke Insight
          </Link>

          <span className="inline-block px-3 py-1 bg-accent/20 text-accent rounded-full text-xs font-medium mb-4">
            {post.category}
          </span>
          
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-300">
            <span className="flex items-center gap-2">
              <Calendar size={16} className="text-accent" /> {formattedDate}
            </span>
            <span className="text-neutral-500">•</span>
            <span className="flex items-center gap-2">
              <Clock size={16} className="text-accent" /> {post.readTime}
            </span>
            <span className="text-neutral-500">•</span>
            <span className="flex items-center gap-2">
              <BookOpen size={16} className="text-accent" /> Tim Yulin Law Office
            </span>
          </div>
        </Container>
      </section>

      {/* Article Content */}
      <Section className="py-12">
        <Container className="max-w-4xl">
          <article className="prose prose-lg max-w-none">
            {/* Cover Image Placeholder */}
            <div className="aspect-video bg-linear-to-br from-primary to-primary-light rounded-2xl mb-8 flex items-center justify-center">
              <BookOpen className="h-24 w-24 text-accent/30" />
            </div>

            <div className="space-y-6 text-neutral-700 leading-relaxed">
              <p className="text-xl text-neutral-600 font-medium">
                Sebagai advokat, kami memahami bahwa setiap keputusan bisnis memiliki implikasi hukum yang perlu dikaji secara komprehensif. Tulisan ini merangkum poin-poin krusial yang sering diabaikan pelaku usaha.
              </p>

              <h2 className="font-serif text-2xl font-bold text-primary mt-12 mb-4 flex items-center gap-3">
                <span className="h-0.5 w-8 bg-accent"></span>
                1. Landasan Regulasi Terbaru
              </h2>
              <p>
                Dalam konteks hukum Indonesia, perubahan regulasi sering kali berdampak langsung pada operasional perusahaan. Pemahaman mendalam terhadap UU terkait menjadi fondasi utama dalam mitigasi risiko.
              </p>
              <p>
                Perusahaan perlu secara proaktif memantau perkembangan regulasi dan menyesuaikan kebijakan internal accordingly. Hal ini termasuk melakukan review berkala terhadap kontrak-kontrak yang sedang berjalan dan memastikan kepatuhan terhadap standar industri terbaru.
              </p>

              <h2 className="font-serif text-2xl font-bold text-primary mt-12 mb-4 flex items-center gap-3">
                <span className="h-0.5 w-8 bg-accent"></span>
                2. Strategi Implementasi
              </h2>
              <p>
                Kami menyarankan pendekatan bertahap: mulai dari audit kepatuhan, penyusunan SOP internal, hingga pelatihan tim manajemen.
              </p>
              
              <ul className="space-y-3 my-6">
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-accent"></div>
                  </div>
                  <span>Lakukan audit menyeluruh terhadap praktik saat ini</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-accent"></div>
                  </div>
                  <span>Susun SOP yang sesuai dengan regulasi terbaru</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-accent"></div>
                  </div>
                  <span>Lakukan pelatihan rutin untuk seluruh tim</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-accent"></div>
                  </div>
                  <span>Monitor dan evaluasi secara berkala</span>
                </li>
              </ul>

              <h2 className="font-serif text-2xl font-bold text-primary mt-12 mb-4 flex items-center gap-3">
                <span className="h-0.5 w-8 bg-accent"></span>
                3. Mitigasi Risiko
              </h2>
              <p>
                Identifikasi potensi risiko sejak dini merupakan kunci keberhasilan. Kami merekomendasikan untuk membentuk tim khusus yang bertanggung jawab atas kepatuhan hukum dan melakukan review berkala.
              </p>

              {/* Quote Box */}
              <div className="bg-neutral-50 border-l-4 border-accent p-6 my-8 rounded-r-xl">
                <p className="text-base font-medium text-primary mb-2 flex items-center gap-2">
                  💡 Catatan Hukum:
                </p>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Informasi ini bersifat umum dan tidak merupakan nasihat hukum formal. Konsultasikan langsung dengan advokat berlisensi untuk analisis yang disesuaikan dengan kondisi spesifik perusahaan Anda.
                </p>
              </div>
            </div>
          </article>

          {/* Share & CTA */}
          <div className="mt-12 pt-8 border-t border-neutral-200">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <span className="text-sm text-neutral-600">Bagikan artikel ini:</span>
                <button className="h-9 w-9 rounded-full bg-neutral-100 hover:bg-accent hover:text-white flex items-center justify-center text-neutral-600 transition-colors">
                  <Share2 size={16} />
                </button>
              </div>
              
              <Link
                href="/kontak"
                className="inline-flex items-center gap-2 px-6 py-3 btn-gradient-gold text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
              >
                Jadwalkan Konsultasi
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}