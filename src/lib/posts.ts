// src/lib/posts.ts
export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
}

export const posts: Post[] = [
  {
    slug: "panduan-merger-akuisisi-2024",
    title: "Panduan Strategis Merger & Akuisisi di Indonesia",
    excerpt:
      "Memahami regulasi terbaru dari KPPU, proses due diligence, dan strategi mitigasi risiko hukum dalam transaksi M&A.",
    date: "2024-05-15",
    category: "Hukum Korporasi",
    readTime: "8 menit baca",
  },
  {
    slug: "implikasi-uu-pdp-terhadap-bisnis",
    title: "Implikasi UU PDP bagi Kepatuhan Data Perusahaan",
    excerpt:
      "Apa yang harus disiapkan korporasi menghadapi UU Pelindungan Data Pribadi? Penjelasan sanksi & langkah praktis.",
    date: "2024-04-20",
    category: "Teknologi & Privasi",
    readTime: "6 menit baca",
  },
  {
    slug: "mekanisme-phk-sesuai-uu-cipta-kerja",
    title: "Mekanisme PHK yang Sah Sesuai UU Cipta Kerja",
    excerpt:
      "Syarat prosedural, perhitungan pesangon, dan hak pekerja yang wajib dipenuhi perusahaan sebelum melakukan PHK.",
    date: "2024-03-10",
    category: "Ketenagakerjaan",
    readTime: "7 menit baca",
  },
];

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getAllPosts(): Post[] {
  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}
