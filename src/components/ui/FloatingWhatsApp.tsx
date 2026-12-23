// src/components/ui/FloatingWhatsApp.tsx
"use client";
import { MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";

export default function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="https://wa.me/6285738942185?text=Halo%20Yulin%20Law%20Office,%20saya%20ingin%20konsultasi%20hukum."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Konsultasi Gratis lewat WhatsApp"
      className={`from-accent to-accent-light fixed right-6 bottom-6 z-50 flex items-center gap-3 rounded-full bg-linear-to-r px-5 py-4 text-white shadow-2xl transition-all duration-300 ${
        isVisible
          ? "visible translate-y-0 opacity-100"
          : "invisible translate-y-20 opacity-0"
      }`}
    >
      <MessageCircle size={24} />
      <span className="hidden text-sm font-semibold sm:block">
        Konsultasi Gratis
      </span>
    </a>
  );
}
