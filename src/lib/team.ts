// src/lib/team.ts
export interface TeamMember {
  name: string;
  position: string;
  specialty: string;
  initials: string;
  linkedin?: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: "Ahmad Fauzi, S.H., M.H.",
    position: "Managing Partner",
    specialty: "Hukum Korporasi & M&A",
    initials: "AF",
    linkedin: "#",
  },
  {
    name: "Dewi Lestari, S.H., LL.M.",
    position: "Senior Associate",
    specialty: "Litigasi & Arbitrase",
    initials: "DL",
    linkedin: "#",
  },
  {
    name: "Budi Santoso, S.H.",
    position: "Associate",
    specialty: "Hukum Ketenagakerjaan & Pajak",
    initials: "BS",
    linkedin: "#",
  },
  {
    name: "Siti Rahayu, S.H., M.Kn.",
    position: "Associate",
    specialty: "Properti & Kepatuhan Regulasi",
    initials: "SR",
    linkedin: "#",
  },
];
