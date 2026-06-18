// src/app/insight/[slug]/page.tsx
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, Clock, ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getPostBySlug } from "@/lib/posts";

interface Props {
  params: Promise<{ slug: string }>;
}

// ✅ 1. FUNGSI METADATA DINAMIS (Bisa diletakkan di atas atau di bawah komponen)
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
    title: post.title,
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

// ✅ 2. KOMPONEN HALAMAN UTAMA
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
      <Section variant="muted" className="py-10 sm:py-14">
        <Container className="max-w-4xl">
          <Link
            href="/insight"
            className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-primary mb-6 transition-colors"
          >
            <ArrowLeft size={16} /> Kembali ke Insight
          </Link>

          <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium mb-3">
            {post.category}
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-primary mb-4 leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 text-sm text-neutral-500 mb-8 pb-6 border-b border-neutral-200">
            <span className="flex items-center gap-1">
              <Calendar size={14} /> {formattedDate}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} /> {post.readTime}
            </span>
          </div>

          {/* Konten Dummy (Nanti diganti CMS/MDX) */}
          <article className="space-y-4 text-neutral-700 leading-relaxed">
            <p>
              Sebagai advokat, kami memahami bahwa setiap keputusan bisnis
              memiliki implikasi hukum yang perlu dikaji secara komprehensif.
              Tulisan ini merangkum poin-poin krusial yang sering diabaikan
              pelaku usaha.
            </p>

            <h2 className="font-serif text-xl font-bold text-primary mt-8 mb-2">
              1. Landasan Regulasi Terbaru
            </h2>
            <p>
              Dalam konteks hukum Indonesia, perubahan regulasi sering kali
              berdampak langsung pada operasional perusahaan. Pemahaman mendalam
              terhadap UU terkait menjadi fondasi utama dalam mitigasi risiko.
            </p>

            <h2 className="font-serif text-xl font-bold text-primary mt-8 mb-2">
              2. Strategi Implementasi
            </h2>
            <p>
              Kami menyarankan pendekatan bertahap: mulai dari audit kepatuhan,
              penyusunan SOP internal, hingga pelatihan tim manajemen.
            </p>

            <div className="bg-neutral-50 border-l-4 border-primary-accent p-4 my-6 rounded-r-lg">
              <p className="text-sm font-medium text-primary">
                💡 Catatan Hukum:
              </p>
              <p className="text-sm mt-1 text-neutral-600">
                Informasi ini bersifat umum. Konsultasikan dengan penasihat
                hukum untuk analisis yang disesuaikan dengan kondisi spesifik
                perusahaan Anda.
              </p>
            </div>
          </article>

          <div className="mt-12 pt-8 border-t border-neutral-200 text-center">
            <p className="text-neutral-600 mb-4">
              Butuh penjelasan lebih mendalam terkait topik ini?
            </p>
            <Link
              href="/kontak"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-light transition-colors"
            >
              Jadwalkan Konsultasi{" "}
              <ArrowLeft size={16} className="rotate-180" />
            </Link>
          </div>
        </Container>
      </Section>
    </main>
  );
}
