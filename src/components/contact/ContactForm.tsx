// src/components/contact/ContactForm.tsx
"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";

// Schema validasi dengan Zod
const contactSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.string().email("Format email tidak valid"),
  subject: z.string().min(5, "Subjek minimal 5 karakter"),
  message: z.string().min(20, "Pesan minimal 20 karakter"),
  // Honeypot field untuk anti-spam (harus tetap kosong)
  company: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    // Cek honeypot: jika terisi, abaikan submit (bot detection)
    if (data.company) {
      console.log("Spam detected");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Gagal mengirim pesan");

      setStatus("success");
      reset();
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Terjadi kesalahan");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Honeypot Field (Hidden) */}
      <input
        type="text"
        {...register("company")}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      {/* Nama */}
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-neutral-700 mb-1"
        >
          Nama Lengkap *
        </label>
        <input
          id="name"
          {...register("name")}
          className={`w-full px-4 py-2 rounded-lg border ${errors.name ? "border-red-500 focus:ring-red-200" : "border-neutral-300 focus:ring-primary/20"} focus:outline-none focus:ring-2 transition`}
          placeholder="Contoh: Ahmad Fauzi"
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-neutral-700 mb-1"
        >
          Email *
        </label>
        <input
          id="email"
          type="email"
          {...register("email")}
          className={`w-full px-4 py-2 rounded-lg border ${errors.email ? "border-red-500 focus:ring-red-200" : "border-neutral-300 focus:ring-primary/20"} focus:outline-none focus:ring-2 transition`}
          placeholder="anda@contoh.com"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
        )}
      </div>

      {/* Subjek */}
      <div>
        <label
          htmlFor="subject"
          className="block text-sm font-medium text-neutral-700 mb-1"
        >
          Subjek *
        </label>
        <input
          id="subject"
          {...register("subject")}
          className={`w-full px-4 py-2 rounded-lg border ${errors.subject ? "border-red-500 focus:ring-red-200" : "border-neutral-300 focus:ring-primary/20"} focus:outline-none focus:ring-2 transition`}
          placeholder="Konsultasi Hukum Korporasi"
        />
        {errors.subject && (
          <p className="mt-1 text-sm text-red-600">{errors.subject.message}</p>
        )}
      </div>

      {/* Pesan */}
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-neutral-700 mb-1"
        >
          Pesan *
        </label>
        <textarea
          id="message"
          rows={5}
          {...register("message")}
          className={`w-full px-4 py-2 rounded-lg border ${errors.message ? "border-red-500 focus:ring-red-200" : "border-neutral-300 focus:ring-primary/20"} focus:outline-none focus:ring-2 transition resize-none`}
          placeholder="Jelaskan kebutuhan hukum Anda secara singkat..."
        />
        {errors.message && (
          <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>
        )}
      </div>

      {/* Status Messages */}
      {status === "success" && (
        <div className="p-3 bg-green-50 border border-green-200 rounded-lg text-sm text-green-800">
          ✅ Pesan berhasil dikirim! Tim kami akan menghubungi Anda dalam 1x24
          jam.
        </div>
      )}
      {status === "error" && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-800">
          ❌ {errorMessage}. Silakan coba lagi atau hubungi kami via email.
        </div>
      )}

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={status === "loading"}
        className="w-full justify-center"
      >
        {status === "loading" ? "Mengirim..." : "Kirim Pesan"}
      </Button>
    </form>
  );
}
