import { NextResponse } from "next/server";
import { inquirySchema } from "@/lib/validations";
// Belum ada pengiriman email. Sambungkan ke Resend di sini; sementara inquiry hanya masuk ke log server.
export async function POST(req: Request) {
  const parsed = inquirySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  console.log("[aksara inquiry]", parsed.data);
  return NextResponse.json({ ok: true });
}
