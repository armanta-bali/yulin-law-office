// src/app/api/contact/route.ts
import { NextResponse } from "next/server";
import { z } from "zod";

// Validasi ulang di server (security best practice)
const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(5),
  message: z.string().min(20),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validated = contactSchema.parse(body);

    // 🎯 SIMULASI: Di production, ganti dengan:
    // 1. Kirim email via Resend/Nodemailer
    // 2. Simpan ke database/CRM
    // 3. Kirim notifikasi ke Slack/Telegram tim

    console.log("📩 New Inquiry:", validated);

    // Simulasi delay network
    await new Promise((resolve) => setTimeout(resolve, 800));

    return NextResponse.json(
      { success: true, message: "Pesan diterima" },
      { status: 200 },
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      // ✅ Perbaikan: gunakan `issues`, bukan `errors`
      return NextResponse.json(
        {
          success: false,
          error: "Validasi gagal",
          details: error.issues.map((issue) => ({
            field: issue.path.join("."),
            message: issue.message,
          })),
        },
        { status: 400 },
      );
    }
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}
