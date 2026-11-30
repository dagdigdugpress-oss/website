import { NextResponse } from "next/server";
import { settings } from "@/lib/data";

/**
 * Mengirim notifikasi teks WhatsApp otomatis ke admin D.U.G melalui Fonnte API.
 * Isi FONNTE_TOKEN di Environment Variables Vercel.
 */
export async function POST(req: Request) {
  const token = (process.env.FONNTE_TOKEN || "").trim();
  if (!token) {
    return NextResponse.json({ ok: false, skipped: true, reason: "FONNTE_TOKEN belum diatur" });
  }

  try {
    const body = (await req.json()) as { target?: string; message?: string };
    const target = (body.target || settings.adminWhatsapp || "").trim();
    const message = (body.message || "").trim();

    if (!target || !message) {
      return NextResponse.json({ ok: false, error: "Target atau pesan kosong" }, { status: 400 });
    }

    const form = new URLSearchParams();
    form.set("target", target);
    form.set("message", message);

    const res = await fetch("https://api.fonnte.com/send", {
      method: "POST",
      headers: {
        Authorization: token,
      },
      body: form,
    });

    const data = (await res.json()) as { status?: boolean; reason?: string };
    if (!res.ok || !data.status) {
      return NextResponse.json(
        { ok: false, error: data.reason || "Fonnte gagal mengirim pesan" },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Error Fonnte" },
      { status: 500 },
    );
  }
}
