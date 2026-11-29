import { notFound } from "next/navigation";
import { settings } from "@/lib/data";

const pages: Record<string, { title: string; body: string }> = {
  about: { title: "About", body: settings.brandStatement },
  contact: { title: "Contact", body: `Email: ${settings.contactEmail} — Kami membalas dalam 1–2 hari kerja.` },
  distribution: { title: "Distribution", body: `Tertarik menjual buku Dug Press di toko Anda? Hubungi ${settings.wholesaleEmail}.` },
  terms: { title: "Terms", body: "Syarat & ketentuan pembelian, pengiriman, dan pengembalian barang di Dug Press." },
};

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(pages).map((page) => ({ page }));
}

export default async function InfoPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const p = pages[page];
  if (!p) notFound();
  return (
    <section className="wrap" style={{ marginTop: 20 }}>
      <h1 className="section-title">{p.title}</h1>
      <p className="statement" style={{ marginTop: 30 }}>{p.body}</p>
    </section>
  );
}
