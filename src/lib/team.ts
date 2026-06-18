// src/lib/team.ts
export interface TeamMember {
  name: string;
  position: string;
  specialty: string;
  initials: string; // Placeholder foto (bisa dihapus saat pakai <Image>)
  photo?: string; // Opsional: "/team/komang.jpg"
  linkedin?: string;
  email?: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: "Komang Yuliantari, S.H.",
    position: "Founder & Managing Partner",
    specialty: "Hukum Korporasi, Litigasi Perdata & Kepatuhan Regulasi",
    initials: "KY",
    linkedin: "https://linkedin.com/in/komangyuliantari",
    email: "yuliantari@yulinlaw.id",
  },
];
