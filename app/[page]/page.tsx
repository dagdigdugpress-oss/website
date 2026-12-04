import Image from "next/image";
import { notFound } from "next/navigation";
import { people, service, settings, social } from "@/lib/data";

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
    // Diisi dari CMS (Contact Information). Paragraf intro dipisah baris kosong.
    const [lead, ...paragraphs] = (people?.contactIntro || "")
      .split(/\n\s*\n/)
      .map((t) => t.trim())
      .filter(Boolean);
    // Beberapa nomor dipisah koma, mis. "0851... (Iyan), 0895... (Fahrul)"
    const phones = (people?.contactPhone || "")
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .map((label) => {
        const digits = label.replace(/\D/g, "");
        const wa = digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
        return { label, href: wa ? `https://wa.me/${wa}` : undefined };
      });
    const instagram = social?.find((s) => s.label.toLowerCase() === "instagram");
    const igHandle = instagram?.url.replace(/\/+$/, "").split("/").pop();
    const rows: { title: string; content: React.ReactNode }[] = [];
    if (settings.contactEmail)
      rows.push({
        title: "Email",
        content: <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>,
      });
    if (phones.length > 0)
      rows.push({
        title: "WhatsApp",
        content: phones.map((p) => (
          <span key={p.label} className="contact-line">
            {p.href ? <a href={p.href} target="_blank" rel="noreferrer">{p.label}</a> : p.label}
          </span>
        )),
      });
    if (instagram && igHandle && !/instagram\.com$/i.test(igHandle))
      rows.push({
        title: "Instagram",
        content: <a href={instagram.url} target="_blank" rel="noreferrer">@{igHandle}</a>,
      });
    if (people?.contactAddress) rows.push({ title: "Alamat", content: people.contactAddress });
    if (people?.contactHours) rows.push({ title: "Jam Operasional", content: people.contactHours });

    return (
      <div className="wrap about-page">
        <h1 className="about-sr-only">Contact</h1>

        {/* ---------- Intro ---------- */}
        <section className="about-intro">
          <p className="about-brand">Contact</p>
          <div>
            <p className="about-label">Hubungi Kami</p>
            {lead && <p className="about-lead">{lead}</p>}
            {paragraphs.length > 0 && (
              <div className="about-body">
                <div>{paragraphs.slice(0, 1).map((t, i) => <p key={i}>{t}</p>)}</div>
                <div>{paragraphs.slice(1).map((t, i) => <p key={i}>{t}</p>)}</div>
              </div>
            )}
          </div>
        </section>

        {/* ---------- Detail kontak ---------- */}
        <section className="about-team-head program-blocks-head">
          <h2 className="about-brand">Kontak</h2>
          <div />
        </section>
        <section>
          {rows.map((r) => (
            <article key={r.title} className="about-member program-block">
              <h3 className="program-block-title">{r.title}</h3>
              <div className="about-member-text contact-value">{r.content}</div>
            </article>
          ))}
        </section>
        {people?.contactNote && <p className="contact-note">{people.contactNote}</p>}
      </div>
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
    const programs = service?.programs ?? [];
    // Diisi dari CMS (Our Program → Program List). Paragraf dipisah baris kosong:
    // paragraf pertama = kalimat besar, sisanya = isi dua kolom.
    const [lead, ...paragraphs] = (service?.programIntro || "")
      .split(/\n\s*\n/)
      .map((t) => t.trim())
      .filter(Boolean);
    const detailRows = (p: (typeof programs)[number]) =>
      [
        ["Peserta", p.audience],
        ["Alat", p.tools],
        ["Format", p.format],
        ["Tempat", p.place],
        ["Durasi", p.duration],
      ].filter((r): r is [string, string] => Boolean(r[1]));

    return (
      <div className="wrap about-page">
        <h1 className="about-sr-only">Our Program</h1>

        {/* ---------- Intro ---------- */}
        <section className="about-intro">
          <p className="about-brand">Our Program</p>
          <div>
            <p className="about-label">Program Kami</p>
            {lead && <p className="about-lead">{lead}</p>}
            {paragraphs.length > 0 && (
              <div className="about-body">
                <div>{paragraphs.slice(0, 1).map((t, i) => <p key={i}>{t}</p>)}</div>
                <div>{paragraphs.slice(1).map((t, i) => <p key={i}>{t}</p>)}</div>
              </div>
            )}
          </div>
        </section>

        {programs.length > 0 && (
          <>
            {/* ---------- Program index ---------- */}
            <section className="about-team-head">
              <h2 className="about-brand">Program</h2>
              <ul className="about-team-index">
                {programs.map((p) => (
                  <li key={p.id}>
                    <a href={`#${p.id}`}>{p.title}</a>
                    <span>{p.subtitle}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* ---------- Program detail: foto kiri, teks kanan ---------- */}
            <section>
              {programs.map((p) => {
                const rows = detailRows(p);
                return (
                  <article key={p.id} id={p.id} className="about-member">
                    {p.photo ? (
                      <Image
                        className="about-member-photo"
                        src={p.photo}
                        alt={p.title}
                        width={800}
                        height={1000}
                        sizes="(max-width: 820px) 40vw, 33vw"
                      />
                    ) : (
                      <div className="about-member-photo" aria-hidden />
                    )}
                    <div className="about-member-text">
                      <h3>{p.title}</h3>
                      {p.subtitle && <h4>{p.subtitle}</h4>}
                      {p.description && <p>{p.description}</p>}
                      {rows.length > 0 && (
                        <dl className="program-details">
                          {rows.map(([label, value]) => (
                            <div key={label}>
                              <dt>{label}</dt>
                              <dd>{value}</dd>
                            </div>
                          ))}
                        </dl>
                      )}
                    </div>
                  </article>
                );
              })}
            </section>
          </>
        )}

        {/* ---------- Distribution / Collaboration / Partnership ---------- */}
        <section className="about-team-head program-blocks-head">
          <h2 className="about-brand">Kerja Sama</h2>
          <div />
        </section>
        <section>
          {blocks.map((b) => (
            <article key={b.title} className="about-member program-block">
              <h3 className="program-block-title">{b.title}</h3>
              <div className="about-member-text">
                <p>{b.body}</p>
                {b.extra && <p className="program-block-extra">{b.extra}</p>}
              </div>
            </article>
          ))}
        </section>
      </div>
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
