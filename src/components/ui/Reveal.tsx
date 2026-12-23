"use client";

import { useInView } from "@/hooks/useInView";

export function Reveal({ children }: { children: React.ReactNode }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${inView ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`}
    >
      {children}
    </div>
  );
}
