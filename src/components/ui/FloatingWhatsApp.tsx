// src/components/ui/FloatingWhatsApp.tsx
"use client";
import { MessageCircle } from "lucide-react";
import { useState } from "react";

export default function FloatingWhatsApp() {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href="https://wa.me/6281234567890?text=Halo%20Yulin%20Law%20Office,%20saya%20ingin%20konsultasi%20hukum."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-full shadow-lg transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-green-500"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label="Chat WhatsApp dengan Tim Yulin Law"
    >
      <MessageCircle size={20} />
      <span
        className={`overflow-hidden transition-all duration-200 ${hovered ? "w-24 opacity-100" : "w-0 opacity-0"}`}
      >
        Konsultasi
      </span>
    </a>
  );
}
