// src/app/insight/page.tsx
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import PostCard from "@/components/blog/PostCard";
import { getAllPosts } from "@/lib/posts";

export default function InsightPage() {
  const posts = getAllPosts();

  return (
    <main>
      <Section variant="muted" className="py-12 sm:py-16">
        <Container className="text-center">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-4">
            Insight & Artikel Hukum
          </h1>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Analisis regulasi, tips kepatuhan bisnis, dan update hukum terkini
            dari tim ahli Yulin Law Office.
          </p>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post.slug} {...post} />
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}
