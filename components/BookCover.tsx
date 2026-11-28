import type { CSSProperties } from "react";
import type { Cover } from "@/lib/data";

/** Sampul buku yang dirender dengan CSS (placeholder sampai foto produk asli tersedia). */
export default function BookCover({ cover }: { cover: Cover }) {
  const { bg, fg, accent = fg, label, sub, variant } = cover;
  const long = label.length > 7;
  const style = {
    background: bg,
    color: fg,
    "--fg": fg,
  } as CSSProperties;

  if (variant === "set") {
    const colors = ["#c9c9cc", "#ff4b3e", "#f7f7f7", "#e4ec3a", "#2f6bff", "#ff9f43"];
    return (
      <div className="cover cv-set" style={style}>
        {colors.map((c) => (
          <span key={c} style={{ background: c, color: c === "#2f6bff" ? "#fff" : "#111" }}>
            {label}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className={`cover cv-${variant}`} style={style}>
      {variant === "type" && (
        <>
          {sub && <div className="cover-sub">{sub}</div>}
          <div className={`cover-label${long ? " long" : ""}`}>{label}</div>
          <div className="bar" style={{ background: accent }} />
        </>
      )}
      {variant === "circle" && (
        <div className="disc" style={{ background: fg, color: bg, boxShadow: `0 0 0 3cqw ${accent}` }}>
          <div className={`cover-label${long ? " long" : ""}`}>{label}</div>
        </div>
      )}
      {variant === "dots" && (
        <>
          <div className="dots">
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} style={{ background: i % 3 === 0 ? accent : fg }} />
            ))}
          </div>
          {label && <div className="cover-label">{label}</div>}
          {sub && <div className="cover-sub">{sub}</div>}
        </>
      )}
      {variant === "stripes" && (
        <>
          {label && <div className="cover-label">{label}</div>}
          <div className="stripes">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} style={{ background: i % 2 ? accent : fg }} />
            ))}
          </div>
        </>
      )}
      {variant === "grid" && (
        <>
          <div className="cells" style={{ color: accent }}>
            {Array.from({ length: 9 }).map((_, i) => (
              <span key={i} />
            ))}
          </div>
          <div className="cover-label">{label}</div>
        </>
      )}
      {variant === "spiral" && (
        <>
          <div className="half" style={{ background: fg }} />
          <div className="rings" />
          <div className="cover-label" style={{ color: fg }}>{label}</div>
        </>
      )}
      {variant === "box" && (
        <>
          <div className={`cover-label${long ? " long" : ""}`}>{label}</div>
          {sub && <div className="cover-sub">{sub}</div>}
        </>
      )}
    </div>
  );
}
