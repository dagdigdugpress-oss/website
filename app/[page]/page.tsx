import Image from "next/image";
import { notFound } from "next/navigation";
import { people, service, settings } from "@/lib/data";

const PAGE_KEYS = [
  "about",
  "contact",
  "service",
  "distribution",
  "collaboration",
  "partnership",
  "terms",
] as const;

export const dynamicParams = false;
export function generateStaticParams() {
  return PAGE_KEYS.map((page) => ({ page }));
}

export default async function InfoPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  if (!PAGE_KEYS.includes(page as (typeof PAGE_KEYS)[number])) notFound();

  if (page === "about") {
    const contributors = people?.contributors ?? [];
    // Diisi dari CMS (About → Deskripsi). Paragraf dipisah baris kosong:
    // paragraf pertama = kalimat besar, sisanya = isi dua kolom.
    const aboutText = people?.aboutContent || settings.brandStatement;
    const [lead, ...paragraphs] = aboutText
      .split(/\n\s*\n/)
      .map((t) => t.trim())
      .filter(Boolean);
    const firstCol = paragraphs.slice(0, 1);
    const secondCol = paragraphs.slice(1);
    return (
      <div className="wrap about-page">
        <h1 className="about-sr-only">{people?.aboutTitle || "About Dug Press"}</h1>

        {/* ---------- Intro ---------- */}
        <section className="about-intro">
          <p className="about-brand">Dag! Dig! Dug! Press</p>
          <div>
            <p className="about-label">Tentang Kami</p>
            <p className="about-lead">
              {lead}
            </p>
            {paragraphs.length > 0 && (
              <div className="about-body">
                <div>{firstCol.map((t, i) => <p key={i}>{t}</p>)}</div>
                <div>{secondCol.map((t, i) => <p key={i}>{t}</p>)}</div>
              </div>
            )}
          </div>
        </section>

        {contributors.length > 0 && (
          <>
            {/* ---------- Team index ---------- */}
            <section className="about-team-head">
              <h2 className="about-brand">Tim Kami</h2>
              <ul className="about-team-index">
                {contributors.map((c) => (
                  <li key={c.id}>
                    <a href={`#${c.id}`}>{c.name}</a>
                    <span>{c.role}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* ---------- Team profiles: foto kiri, teks kanan ---------- */}
            <section>
              {contributors.map((c) => (
                <article key={c.id} id={c.id} className="about-member">
                  {c.photo ? (
                    <Image
                      className="about-member-photo"
                      src={c.photo}
                      alt={c.name}
                      width={800}
                      height={1000}
                      sizes="(max-width: 820px) 40vw, 33vw"
                    />
                  ) : (
                    <div className="about-member-photo" aria-hidden />
                  )}
                  <div className="about-member-text">
                    <h3>{c.name}</h3>
                    <h4>{c.role}</h4>
                    {c.bio && <p>{c.bio}</p>}
                    {c.link && (
                      <p className="about-member-social">
                        <a href={c.link} target="_blank" rel="noreferrer">Instagram ↗</a>
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </section>
          </>
        )}
      </div>
    );
  }

  if (page === "contact") {
    return (
      <section className="wrap" style={{ marginTop: 20, maxWidth: 820 }}>
        <h1 className="section-title">Contact</h1>
        <div style={{ marginTop: 28, display: "grid", gap: 12, fontSize: 16 }}>
          <div><strong>Email:</strong> {settings.contactEmail}</div>
          {people?.contactPhone && <div><strong>Telepon / WA:</strong> {people.contactPhone}</div>}
          {people?.contactAddress && <div><strong>Alamat:</strong> {people.contactAddress}</div>}
          {people?.contactHours && <div><strong>Jam Operasional:</strong> {people.contactHours}</div>}
          <p style={{ margin: "8px 0 0", color: "var(--color-muted)" }}>
            {people?.contactNote || "Kami membalas dalam 1–2 hari kerja."}
          </p>
        </div>
      </section>
    );
  }

  if (page === "service") {
    const blocks = [
      {
        title: service?.distributionTitle || "Distribution",
        body: service?.distributionContent || `Tertarik menjual buku Dug Press di toko Anda? Hubungi ${settings.wholesaleEmail}.`,
        extra: `Wholesale: ${settings.wholesaleEmail}`,
      },
      {
        title: service?.collaborationTitle || "Collaboration",
        body: service?.collaborationContent || "Kolaborasi penerbitan, pameran, dan proyek visual bersama Dug Press.",
      },
      {
        title: service?.partnershipTitle || "Partnership",
        body: service?.partnershipContent || "Program kemitraan untuk festival buku, institusi, dan brand.",
      },
    ];
    return (
      <section className="wrap" style={{ marginTop: 20, maxWidth: 960 }}>
        <h1 className="section-title">Service</h1>
        <div style={{ marginTop: 32, display: "grid", gap: 36 }}>
          {blocks.map((b) => (
            <div key={b.title} style={{ borderTop: "1px solid #e5e5e5", paddingTop: 20 }}>
              <h2 className="section-title sm" style={{ marginBottom: 10 }}>{b.title}</h2>
              <p style={{ fontSize: 16, lineHeight: 1.6, margin: 0 }}>{b.body}</p>
              {b.extra && <p style={{ fontSize: 14, color: "var(--color-muted)", marginTop: 8 }}>{b.extra}</p>}
            </div>
          ))}
        </div>
      </section>
    );
  }

  const singleMap: Record<string, { title: string; body: string }> = {
    distribution: {
      title: service?.distributionTitle || "Distribution",
      body: service?.distributionContent || `Tertarik menjual buku Dug Press di toko Anda? Hubungi ${settings.wholesaleEmail}.`,
    },
    collaboration: {
      title: service?.collaborationTitle || "Collaboration",
      body: service?.collaborationContent || "Kolaborasi penerbitan, pameran, dan proyek visual bersama Dug Press.",
    },
    partnership: {
      title: service?.partnershipTitle || "Partnership",
      body: service?.partnershipContent || "Program kemitraan untuk festival buku, institusi, dan brand.",
    },
    terms: {
      title: "Terms",
      body: "Syarat & ketentuan pembelian, pengiriman, dan pengembalian barang di Dug Press.",
    },
  };

  const p = singleMap[page];
  return (
    <section className="wrap" style={{ marginTop: 20, maxWidth: 960 }}>
      <h1 className="section-title">{p.title}</h1>
      <p className="statement" style={{ marginTop: 30 }}>{p.body}</p>
    </section>
  );
}
