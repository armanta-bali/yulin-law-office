// src/components/blog/PostCard.tsx
import Link from "next/link";
import { Calendar, Clock, ArrowRight, BookOpen } from "lucide-react";

interface PostCardProps {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
}

export default function PostCard({
  slug,
  title,
  excerpt,
  date,
  category,
  readTime,
}: PostCardProps) {
  const formattedDate = new Date(date).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Link href={`/insight/${slug}`}>
      <article className="group hover:border-accent flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-all duration-300 hover:shadow-xl">
        {/* Cover Image Placeholder */}
        <div className="from-primary to-primary-light relative aspect-video overflow-hidden bg-linear-to-br">
          <div className="absolute inset-0 flex items-center justify-center">
            <BookOpen className="text-accent/30 h-16 w-16 transition-transform duration-300 group-hover:scale-110" />
          </div>
          <div className="absolute top-3 left-3">
            <span className="bg-accent/90 rounded-full px-2 py-1 text-xs font-semibold text-white shadow-md">
              {category}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-neutral-500">
            <span className="flex items-center gap-1">
              <Calendar size={12} className="text-accent" /> {formattedDate}
            </span>
            <span className="text-neutral-300">•</span>
            <span className="flex items-center gap-1">
              <Clock size={12} className="text-accent" /> {readTime}
            </span>
          </div>

          <h2 className="text-primary group-hover:text-accent mb-2 line-clamp-2 font-serif text-lg font-bold transition-colors">
            {title}
          </h2>

          <p className="mb-4 line-clamp-3 flex-1 text-sm leading-relaxed text-neutral-600">
            {excerpt}
          </p>

          <div className="text-accent-dark mt-auto inline-flex items-center gap-2 text-sm font-semibold transition-all group-hover:gap-3">
            Baca Selengkapnya
            <ArrowRight size={14} />
          </div>
        </div>
      </article>
    </Link>
  );
}
