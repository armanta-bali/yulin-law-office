// src/app/insight/page.tsx
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import PostCard from "@/components/blog/PostCard";
import { getAllPosts } from "@/lib/posts";
import { BookOpen, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function InsightPage() {
  const posts = getAllPosts();
  const featuredPost = posts[0]; // Artikel terbaru sebagai featured

  return (
    <main>
      {/* 1. Page Header - Premium Dark */}
      <section className="relative bg-gradient-hero text-white py-16 sm:py-20 overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />
        
        <Container className="relative z-10 text-center">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4">
            Insight & <span className="gradient-text-gold">Artikel Hukum</span>
          </h1>
          <p className="text-lg text-neutral-300 max-w-2xl mx-auto">
            Analisis regulasi, tips kepatuhan bisnis, dan update hukum terkini 
            dari tim ahli Yulin Law Office.
          </p>
        </Container>
      </section>

      {/* 2. Featured Post */}
      {featuredPost && (
        <Section className="py-12">
          <Container>
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="h-5 w-5 text-accent" />
              <h2 className="font-serif text-2xl font-bold text-primary">Artikel Unggulan</h2>
            </div>
            
            <Link href={`/insight/${featuredPost.slug}`}>
              <article className="group grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white rounded-2xl border border-neutral-200 overflow-hidden hover:shadow-2xl transition-all duration-300">
                {/* Cover Image */}
                <div className="aspect-video lg:aspect-auto lg:h-full relative overflow-hidden">
                  <div className="absolute inset-0 bg-linear-to-br from-primary to-primary-light flex items-center justify-center">
                    <BookOpen className="h-20 w-20 text-accent/30" />
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-gradient-gold text-white text-xs font-semibold rounded-full shadow-lg">
                      FEATURED
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-500 mb-4">
                    <span className="px-3 py-1 bg-accent/10 text-accent rounded-full font-medium">
                      {featuredPost.category}
                    </span>
                    <span className="text-xs">•</span>
                    <span>{new Date(featuredPost.date).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</span>
                    <span className="text-xs">•</span>
                    <span>{featuredPost.readTime}</span>
                  </div>
                  
                  <h3 className="font-serif text-2xl lg:text-3xl font-bold text-primary mb-4 group-hover:text-accent transition-colors">
                    {featuredPost.title}
                  </h3>
                  
                  <p className="text-neutral-600 leading-relaxed mb-6">
                    {featuredPost.excerpt}
                  </p>
                  
                  <div className="inline-flex items-center gap-2 text-accent font-semibold group-hover:gap-3 transition-all">
                    Baca Artikel Lengkap
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </article>
            </Link>
          </Container>
        </Section>
      )}

      {/* 3. All Posts Grid */}
      <Section variant="muted">
        <Container>
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-serif text-2xl font-bold text-primary">
              Semua Artikel
            </h2>
            <span className="text-sm text-neutral-500">
              {posts.length} artikel tersedia
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post.slug} {...post} />
            ))}
          </div>
        </Container>
      </Section>

      {/* 4. Newsletter CTA */}
      <Section className="bg-gradient-hero text-white">
        <Container className="text-center max-w-3xl">
          <h2 className="font-serif text-3xl font-bold mb-4">
            Dapatkan Update <span className="gradient-text-gold">Hukum Terbaru</span>
          </h2>
          <p className="text-neutral-200 mb-8">
            Berlangganan newsletter kami untuk menerima analisis regulasi dan tips hukum langsung ke inbox Anda.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Email Anda"
              className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-neutral-400 focus:outline-none focus:border-accent"
            />
            <button className="px-6 py-3 btn-gradient-gold text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all">
              Berlangganan
            </button>
          </div>
          <p className="text-xs text-neutral-400 mt-4">
            🔒 Kami menghormati privasi Anda. Unsubscribe kapan saja.
          </p>
        </Container>
      </Section>
    </main>
  );
}