import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Mengirim email pesanan beserta lampiran foto bukti pembayaran via Gmail SMTP.
 * Tidak menyimpan data atau file di server (diproses langsung di memori).
 */
export async function POST(req: Request) {
  const user = (process.env.GMAIL_USER || "").trim();
  const pass = (process.env.GMAIL_APP_PASSWORD || "").trim();
  const to = (process.env.ORDER_TO_EMAIL || user).trim();

  if (!user || !pass) {
    return NextResponse.json({ ok: false, fallback: true });
  }

  try {
    const form = await req.formData();
    const name = String(form.get("Nama_Pembeli") || "").trim();
    const wa = String(form.get("Nomor_WhatsApp") || "").trim();
    const address = String(form.get("Alamat_Pengiriman") || "").trim();
    const note = String(form.get("Catatan") || "-").trim();
    const detail = String(form.get("Detail_Pesanan") || "").trim();
    const total = String(form.get("Total_Bayar") || "").trim();
    const bank = String(form.get("Rekening_Tujuan") || "").trim();
    const file = form.get("attachment");

    if (!name || !wa || !address || !(file instanceof File)) {
      return NextResponse.json({ ok: false, error: "Data pesanan atau bukti pembayaran tidak lengkap." }, { status: 400 });
    }

    if (!/^image\/(jpeg|png|webp)$/i.test(file.type) || file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ ok: false, error: "File bukti pembayaran tidak valid (maks 5 MB JPG/PNG/WebP)." }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"D.U.G Web Store" <${user}>`,
      to,
      subject: `Pesanan Baru D.U.G - ${name}`,
      html: `
        <div style="font-family:Helvetica,Arial,sans-serif;color:#1a1a1a;line-height:1.5">
          <h2 style="margin:0 0 12px">Pesanan Baru D.U.G</h2>
          <p><strong>Nama Pembeli:</strong> ${esc(name)}</p>
          <p><strong>Nomor WhatsApp:</strong> ${esc(wa)}</p>
          <p><strong>Alamat Pengiriman:</strong><br/>${esc(address).replace(/\n/g, "<br/>")}</p>
          <p><strong>Catatan:</strong> ${esc(note)}</p>
          <p><strong>Detail Pesanan:</strong><br/>${esc(detail).replace(/\n/g, "<br/>")}</p>
          <p><strong>Total Bayar:</strong> ${esc(total)}</p>
          <p><strong>Rekening Tujuan:</strong> ${esc(bank)}</p>
          <p><strong>Bukti Pembayaran:</strong> terlampir (${esc(file.name)})</p>
        </div>
      `,
      attachments: [
        {
          filename: file.name,
          content: buffer,
          contentType: file.type,
        },
      ],
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Gagal mengirim email pesanan." },
      { status: 500 },
    );
  }
}
