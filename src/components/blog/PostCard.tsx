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
      <article className="group bg-white rounded-xl border border-neutral-200 overflow-hidden hover:border-accent hover:shadow-xl transition-all duration-300 flex flex-col h-full">
        {/* Cover Image Placeholder */}
        <div className="aspect-video relative overflow-hidden bg-linear-to-br from-primary to-primary-light">
          <div className="absolute inset-0 flex items-center justify-center">
            <BookOpen className="h-16 w-16 text-accent/30 group-hover:scale-110 transition-transform duration-300" />
          </div>
          <div className="absolute top-3 left-3">
            <span className="px-2 py-1 bg-accent/90 text-white text-xs font-semibold rounded-full shadow-md">
              {category}
            </span>
          </div>
        </div>

        <div className="p-5 flex flex-col flex-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 mb-3">
            <span className="flex items-center gap-1">
              <Calendar size={12} className="text-accent" /> {formattedDate}
            </span>
            <span className="text-neutral-300">•</span>
            <span className="flex items-center gap-1">
              <Clock size={12} className="text-accent" /> {readTime}
            </span>
          </div>

          <h3 className="text-lg font-serif font-bold text-primary mb-2 group-hover:text-accent transition-colors line-clamp-2">
            {title}
          </h3>

          <p className="text-sm text-neutral-600 leading-relaxed mb-4 line-clamp-3 flex-1">
            {excerpt}
          </p>

          <div className="inline-flex items-center gap-2 text-sm font-semibold text-accent group-hover:gap-3 transition-all mt-auto">
            Baca Selengkapnya
            <ArrowRight size={14} />
          </div>
        </div>
      </article>
    </Link>
  );
}