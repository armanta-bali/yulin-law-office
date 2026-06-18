// src/app/error.tsx
"use client";
import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Runtime Error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center p-8 text-center">
      <h2 className="font-serif text-2xl font-bold text-primary mb-2">
        Terjadi Kesalahan
      </h2>
      <p className="text-neutral-600 mb-6">
        Mohon maaf, halaman tidak dapat dimuat dengan benar.
      </p>
      <Button onClick={() => reset()} variant="primary">
        Coba Lagi
      </Button>
    </div>
  );
}
