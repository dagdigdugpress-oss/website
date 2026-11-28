import { notFound } from "next/navigation";

const pages: Record<string, { title: string; body: string }> = {
  about: { title: "About", body: "Dug Press adalah penerbit independen dan toko buku online yang berfokus pada desain dan budaya visual. Kami memproduksi dan mengkurasi koleksi buku dari seluruh dunia." },
  contact: { title: "Contact", body: "Email: halo@dugpress.id — Kami membalas dalam 1–2 hari kerja." },
  distribution: { title: "Distribution", body: "Tertarik menjual buku Dug Press di toko Anda? Hubungi wholesale@dugpress.id." },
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
