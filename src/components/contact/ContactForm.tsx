// src/components/contact/ContactForm.tsx
"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";

const contactSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.string().email("Format email tidak valid"),
  subject: z.string().min(5, "Subjek minimal 5 karakter"),
  message: z.string().min(20, "Pesan minimal 20 karakter"),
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
    if (data.company) return;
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

  const inputClass = (hasError: boolean) =>
    `w-full px-4 py-3 rounded-lg border ${
      hasError
        ? "border-red-500 focus:ring-red-200"
        : "border-neutral-300 focus:border-accent focus:ring-accent/20"
    } focus:outline-none focus:ring-2 transition`;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <input
        type="text"
        {...register("company")}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div>
        <label
          htmlFor="name"
          className="mb-1 block text-sm font-medium text-neutral-700"
        >
          Nama Lengkap *
        </label>
        <input
          id="name"
          {...register("name")}
          className={inputClass(!!errors.name)}
          placeholder="Contoh: Ahmad Fauzi"
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-1 block text-sm font-medium text-neutral-700"
        >
          Email *
        </label>
        <input
          id="email"
          type="email"
          {...register("email")}
          className={inputClass(!!errors.email)}
          placeholder="anda@contoh.com"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="subject"
          className="mb-1 block text-sm font-medium text-neutral-700"
        >
          Subjek *
        </label>
        <input
          id="subject"
          {...register("subject")}
          className={inputClass(!!errors.subject)}
          placeholder="Konsultasi Adopsi Anak"
        />
        {errors.subject && (
          <p className="mt-1 text-sm text-red-600">{errors.subject.message}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-1 block text-sm font-medium text-neutral-700"
        >
          Pesan *
        </label>
        <textarea
          id="message"
          rows={5}
          {...register("message")}
          className={`${inputClass(!!errors.message)} resize-none`}
          placeholder="Jelaskan kebutuhan hukum Anda secara singkat..."
        />
        {errors.message && (
          <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>
        )}
      </div>

      {status === "success" && (
        <div className="flex items-start gap-2 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800">
          <span className="text-lg">✅</span>
          <span>
            Pesan berhasil dikirim! Tim kami akan menghubungi Anda dalam 1x24
            jam.
          </span>
        </div>
      )}
      {status === "error" && (
        <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <span className="text-lg">❌</span>
          <span>
            {errorMessage}. Silakan coba lagi atau hubungi via WhatsApp.
          </span>
        </div>
      )}

      <Button
        type="submit"
        disabled={status === "loading"}
        className="btn-gradient-gold hover:shadow-accent/30 w-full justify-center text-white transition-all hover:shadow-lg"
      >
        {status === "loading" ? "Mengirim..." : "Kirim Pesan"}
      </Button>

      <p className="text-center text-xs text-neutral-500">
        🔒 Data Anda aman dan dilindungi oleh Attorney-Client Privilege
      </p>
    </form>
  );
}
