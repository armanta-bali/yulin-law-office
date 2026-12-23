import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  subject: z.string().min(5).max(150),
  message: z.string().min(20).max(3000),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  // Bot biasanya mengisi kolom tersembunyi ini
  if (body?.company) {
    return NextResponse.json({ success: true });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validasi gagal" }, { status: 400 });
  }
  const { name, email, subject, message } = parsed.data;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Website <onboarding@resend.dev>",
      to: "komangyuliantari.sh@gmail.com",
      reply_to: email,
      subject: `[Website] ${subject}`,
      text: `Nama: ${name}\nEmail: ${email}\n\n${message}`,
    }),
  });

  if (!res.ok) {
    console.error("Resend gagal:", res.status);
    return NextResponse.json({ error: "Gagal mengirim" }, { status: 502 });
  }
  return NextResponse.json({ success: true });
}
