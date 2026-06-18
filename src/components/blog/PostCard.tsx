// src/components/blog/PostCard.tsx
import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, ArrowRight } from "lucide-react";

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
    <article className="group bg-white rounded-xl border border-neutral-200 overflow-hidden hover:shadow-md transition-all duration-200 flex flex-col h-full">
      {/* Placeholder Cover */}
      <div className="aspect-video relative">
        <Image
          src={`/blog/${slug}-cover.jpg`} // Sesuaikan dengan struktur folder Anda
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          loading="lazy"
        />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 mb-3">
          <span className="px-2 py-0.5 bg-primary/10 text-primary rounded-full font-medium">
            {category}
          </span>
          <span className="flex items-center gap-1">
            <Calendar size={12} /> {formattedDate}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={12} /> {readTime}
          </span>
        </div>
        <h3 className="text-lg font-semibold text-primary mb-2 group-hover:text-primary-accent transition-colors line-clamp-2">
          {title}
        </h3>
        <p className="text-sm text-neutral-600 leading-relaxed mb-4 line-clamp-3 flex-1">
          {excerpt}
        </p>
        <Link
          href={`/insight/${slug}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-primary-accent hover:text-primary transition-colors mt-auto"
        >
          Baca Selengkapnya <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}
