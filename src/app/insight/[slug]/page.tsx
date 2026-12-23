import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getAllPosts, getPostBySlug } from "@/lib/posts";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug((await params).slug);
  if (!post) return { title: "Artikel Tidak Ditemukan" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      url: `/insight/${post.slug}`,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      images: ["/og-image.jpg"],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const post = getPostBySlug((await params).slug);
  if (!post) notFound();

  const date = new Date(post.date).toLocaleDateString("id-ID", {
    dateStyle: "long",
  });

  return (
    <>
      <section className="bg-gradient-hero py-16 text-white">
        <Container className="max-w-3xl">
          <Link
            href="/insight"
            className="hover:text-accent text-sm text-neutral-300"
          >
            ← Kembali ke Insight
          </Link>
          <p className="text-accent mt-6 text-sm">{post.category}</p>
          <h1 className="my-4 font-serif text-3xl font-bold sm:text-4xl">
            {post.title}
          </h1>
          <p className="text-sm text-neutral-300">
            {date} • {post.readTime}
          </p>
        </Container>
      </section>

      <Section className="py-12">
        <Container className="max-w-3xl">
          <article className="space-y-8 leading-relaxed text-neutral-700">
            {post.content.map((part) => (
              <div key={part.heading} className="space-y-4">
                <h2 className="text-primary font-serif text-2xl font-bold">
                  {part.heading}
                </h2>
                {part.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            ))}
          </article>
          <p className="border-accent mt-10 border-l-4 bg-neutral-50 p-4 text-sm">
            Informasi ini bersifat umum dan bukan nasihat hukum formal.
          </p>
          <Link
            href="/kontak"
            className="btn-gradient-gold mt-8 inline-block rounded-lg px-6 py-3 font-semibold text-white"
          >
            Jadwalkan Konsultasi
          </Link>
        </Container>
      </Section>
    </>
  );
}
