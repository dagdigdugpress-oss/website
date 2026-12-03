import Link from "next/link";
import { footer, social } from "@/lib/data";

const defaultShop = [
  { label: "All Books", href: "/collections/all-books" },
  { label: "Merch", href: "/collections/merch" },
];

const defaultInfo = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Service", href: "/service" },
  { label: "Distribution", href: "/distribution" },
  { label: "Terms", href: "/terms" },
  { label: "News", href: "/news" },
];

const defaultSocial = [
  { label: "Instagram", url: "https://instagram.com" },
  { label: "Pinterest", url: "https://pinterest.com" },
  { label: "TikTok", url: "https://tiktok.com" },
  { label: "X", url: "https://x.com" },
];

export default function Footer() {
  const shopLinks = footer?.shopLinks && footer.shopLinks.length > 0 ? footer.shopLinks : defaultShop;
  const infoLinks = footer?.infoLinks && footer.infoLinks.length > 0 ? footer.infoLinks : defaultInfo;
  const socialLinks = social && social.length > 0 ? social : defaultSocial;

  return (
    <footer className="site-footer">
      <div className="footer-cols">
        <div>
          <h3>Shop</h3>
          <ul>
            {shopLinks.map((l) => (
              <li key={`${l.href}-${l.label}`}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Info</h3>
          <ul>
            {infoLinks.map((l) => (
              <li key={`${l.href}-${l.label}`}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Social</h3>
          <ul>
            {socialLinks.map((s) => (
              <li key={`${s.url}-${s.label}`}>
                <a href={s.url} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Newsletter</h3>
          <p style={{ margin: "0 0 10px" }}>
            {footer?.newsletterText || "Berlangganan untuk kabar rilisan terbaru."}
          </p>
          <a href="#newsletter" className="pill">Subscribe</a>
        </div>
      </div>
      <div className="footer-bottom">
        <select className="select" aria-label="Negara / mata uang" defaultValue="id">
          <option value="id">Indonesia (IDR Rp)</option>
          <option value="sg">Singapore (SGD $)</option>
          <option value="my">Malaysia (MYR RM)</option>
        </select>
        <div className="pay-icons" aria-label="Metode pembayaran">
          {["VISA", "MASTERCARD", "QRIS", "GOPAY", "OVO", "BCA"].map((p) => (
            <span key={p}>{p}</span>
          ))}
        </div>
        <span>© {new Date().getFullYear()} {footer?.copyrightText || "Dug Press"}</span>
      </div>
    </footer>
  );
}
