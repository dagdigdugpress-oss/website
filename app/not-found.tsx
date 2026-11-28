import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap" style={{ marginTop: 40 }}>
      <p className="statement" style={{ marginTop: 0 }}>Halaman tidak ditemukan.</p>
      <Link href="/" className="pill">Kembali ke beranda</Link>
    </section>
  );
}
