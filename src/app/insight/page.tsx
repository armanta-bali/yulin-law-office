import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import PostCard from "@/components/blog/PostCard";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Artikel Hukum",
  description:
    "Artikel tentang pengangkatan anak, hukum keluarga, perdata, dan pertanahan dari Yulin Law Office, Tabanan, Bali.",
};

export default function InsightPage() {
  const posts = getAllPosts();

  return (
    <>
      <section className="bg-gradient-hero py-16 text-white sm:py-20">
        <Container className="text-center">
          <h1 className="mb-4 font-serif text-4xl font-bold sm:text-5xl">
            Insight & <span className="gradient-text-gold">Artikel Hukum</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-neutral-300">
            Penjelasan seputar hukum keluarga, adopsi, perdata, dan pertanahan.
          </p>
        </Container>
      </section>

      <Section variant="muted">
        <Container>
          {posts.length === 0 ? (
            <p className="text-center text-neutral-600">
              Artikel sedang disiapkan.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.slug} {...post} />
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
