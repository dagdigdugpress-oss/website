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
    return (
      <section className="wrap" style={{ marginTop: 20, maxWidth: 960 }}>
        <h1 className="section-title">{people?.aboutTitle || "About Dug Press"}</h1>
        <p className="statement" style={{ marginTop: 30 }}>
          {people?.aboutContent || settings.brandStatement}
        </p>
        {contributors.length > 0 && (
          <div style={{ marginTop: 48 }}>
            <h2 className="section-title sm" style={{ marginBottom: 20 }}>Contributors</h2>
            <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))" }}>
              {contributors.map((c) => (
                <div key={c.id} style={{ borderTop: "1px solid #e5e5e5", paddingTop: 12 }}>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>{c.name}</div>
                  <div style={{ fontSize: 13, color: "var(--color-muted)" }}>{c.role}</div>
                  {c.bio && <p style={{ fontSize: 14, margin: "8px 0 0" }}>{c.bio}</p>}
                  {c.link && (
                    <a href={c.link} target="_blank" rel="noreferrer" style={{ fontSize: 13, display: "inline-block", marginTop: 6 }}>
                      {c.link}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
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
