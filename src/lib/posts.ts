// src/lib/posts.ts
export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // YYYY-MM-DD
  category: string;
  readTime: string;
  published: boolean;
  content: { heading: string; paragraphs: string[] }[];
}

const posts: Post[] = [
  {
    slug: "panduan-merger-akuisisi-2024",
    title: "Panduan Strategis Merger & Akuisisi di Indonesia",
    excerpt:
      "Memahami regulasi terbaru dari KPPU, proses due diligence, dan strategi mitigasi risiko hukum dalam transaksi M&A.",
    date: "2024-05-15",
    category: "Hukum Korporasi",
    readTime: "8 menit baca",
    published: false,
    content: [],
  },
  {
    slug: "implikasi-uu-pdp-terhadap-bisnis",
    title: "Implikasi UU PDP bagi Kepatuhan Data Perusahaan",
    excerpt:
      "Apa yang harus disiapkan korporasi menghadapi UU Pelindungan Data Pribadi? Penjelasan sanksi & langkah praktis.",
    date: "2024-04-20",
    category: "Teknologi & Privasi",
    readTime: "6 menit baca",
    published: false,
    content: [],
  },
  {
    slug: "mekanisme-phk-sesuai-uu-cipta-kerja",
    title: "Mekanisme PHK yang Sah Sesuai UU Cipta Kerja",
    excerpt:
      "Syarat prosedural, perhitungan pesangon, dan hak pekerja yang wajib dipenuhi perusahaan sebelum melakukan PHK.",
    date: "2024-03-10",
    category: "Ketenagakerjaan",
    readTime: "7 menit baca",
    published: false,
    content: [],
  },
  {
    slug: "pengangkatan-anak-di-bali",
    title: "Syarat dan Prosedur Pengangkatan Anak di Bali",
    excerpt:
      "Syarat calon orang tua angkat, syarat anak, dan tahapan hingga penetapan pengadilan.",
    date: "2026-12-23",
    category: "Hukum Keluarga",
    readTime: "4 menit baca",
    published: true, // ubah ke true setelah diperiksa advokat
    content: [
      {
        heading: "Apa itu pengangkatan anak?",
        paragraphs: [
          "Pengangkatan anak mengalihkan tanggung jawab pengasuhan seorang anak kepada orang tua angkat, demi kepentingan terbaik anak. Hubungan darah anak dengan orang tua kandungnya tidak terputus.",
          "Aturan utamanya antara lain Peraturan Pemerintah Nomor 54 Tahun 2007 dan Peraturan Menteri Sosial Nomor 110 Tahun 2009.",
        ],
      },
      {
        heading: "Syarat calon orang tua angkat",
        paragraphs: [
          "Sehat jasmani dan rohani, berusia 30 sampai 55 tahun, berkelakuan baik, tidak pernah dihukum karena kejahatan, serta mampu secara ekonomi dan sosial.",
          "Untuk pasangan suami istri: telah menikah paling singkat 5 tahun, bukan pasangan sejenis, dan belum punya anak atau hanya punya satu anak.",
          "Agama orang tua angkat harus sama dengan agama calon anak angkat. Diperlukan juga izin tertulis orang tua atau wali, laporan pekerja sosial, dan izin instansi sosial.",
        ],
      },
      {
        heading: "Syarat anak yang akan diangkat",
        paragraphs: [
          "Anak belum berusia 18 tahun. Prioritas utama adalah anak di bawah 6 tahun. Usia 6 sampai belum 12 tahun memerlukan alasan mendesak, dan usia 12 sampai belum 18 tahun memerlukan kebutuhan perlindungan khusus.",
        ],
      },
      {
        heading: "Tahapan secara umum",
        paragraphs: [
          "Menyiapkan dokumen dan mengajukan permohonan izin ke Dinas Sosial. Pekerja sosial kemudian menilai kelayakan calon orang tua angkat.",
          "Calon anak angkat diasuh paling singkat 6 bulan sejak izin pengasuhan diberikan.",
          "Setelah izin pengangkatan diperoleh, permohonan penetapan diajukan ke pengadilan: Pengadilan Agama bagi yang beragama Islam, Pengadilan Negeri bagi yang lain.",
          "Penetapan pengadilan lalu dilaporkan ke Dinas Kependudukan dan Pencatatan Sipil.",
        ],
      },
      {
        heading: "Bagaimana dengan adat di Bali?",
        paragraphs: [
          "Di Bali, pengangkatan anak dapat dilakukan menurut hukum adat melalui upacara meperas, yang menandai penerimaan anak ke dalam keluarga angkatnya. Namun, prosesnya sebaiknya tidak berhenti pada upacara adat. Orang tua angkat perlu mengajukan permohonan penetapan ke Pengadilan Negeri agar status anak tersebut diakui secara hukum negara, sehingga hak-haknya, termasuk dalam hal pewarisan, memiliki kepastian hukum.",
        ],
      },
    ],
  },
];

export function getAllPosts(): Post[] {
  return posts
    .filter((post) => post.published)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}
