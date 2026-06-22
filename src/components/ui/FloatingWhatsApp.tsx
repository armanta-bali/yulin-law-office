// src/components/ui/FloatingWhatsApp.tsx
"use client";
import { MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";

export default function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  // Tampilkan button setelah scroll 300px
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    toggleVisibility(); // Check initial position

    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // Auto-hide tooltip setelah 5 detik
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setShowTooltip(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  return (
    <>
      {/* Tooltip */}
      {isVisible && showTooltip && (
        <div className="fixed bottom-24 right-6 z-50 animate-fade-in">
          <div className="bg-primary text-white text-sm px-4 py-2 rounded-lg shadow-lg relative">
            <p className="font-medium">Butuh bantuan hukum?</p>
            <p className="text-xs text-neutral-300">Chat langsung dengan tim kami</p>
            <div className="absolute -bottom-2 right-6 w-4 h-4 bg-primary transform rotate-45"></div>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => {
          window.open(
            "https://wa.me/6285738942185?text=Halo%20Yulin%20Law%20Office,%20saya%20ingin%20konsultasi%20hukum.",
            "_blank"
          );
          setShowTooltip(false);
        }}
        className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-linear-to-r from-accent to-accent-light hover:from-accent-light hover:to-accent text-white px-5 py-4 rounded-full shadow-2xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent group ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0 pointer-events-none"
        }`}
        onMouseEnter={() => setShowTooltip(false)}
        onMouseLeave={() => setShowTooltip(false)}
        aria-label="Chat WhatsApp dengan Tim Yulin Law Office"
      >
        {/* Pulse Animation */}
        <span className="absolute inset-0 rounded-full bg-accent/30 animate-ping"></span>
        
        {/* Icon */}
        <div className="relative z-10">
          <MessageCircle size={24} className="group-hover:scale-110 transition-transform" />
        </div>

        {/* Text - Hidden di mobile */}
        <span className="relative z-10 hidden sm:block font-semibold text-sm whitespace-nowrap">
          Konsultasi Gratis
        </span>

        {/* Badge Notification */}
        <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold animate-pulse">
          1
        </span>
      </button>
    </>
  );
}