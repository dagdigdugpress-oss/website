import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-cols">
        <div>
          <h3>Shop</h3>
          <ul>
            <li><Link href="/collections/all-books">All Books</Link></li>
            <li><Link href="/collections/dug-press-books">Dug Press Books</Link></li>
            <li><Link href="/collections/merch">Merch</Link></li>
            <li><Link href="/collections/vouchers">Vouchers</Link></li>
            <li><Link href="/collections/sample-sale">Sample Sale</Link></li>
          </ul>
        </div>
        <div>
          <h3>Info</h3>
          <ul>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/distribution">Distribution</Link></li>
            <li><Link href="/terms">Terms</Link></li>
            <li><Link href="/news">News</Link></li>
          </ul>
        </div>
        <div>
          <h3>Social</h3>
          <ul>
            <li><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a></li>
            <li><a href="https://pinterest.com" target="_blank" rel="noreferrer">Pinterest</a></li>
            <li><a href="https://tiktok.com" target="_blank" rel="noreferrer">TikTok</a></li>
            <li><a href="https://x.com" target="_blank" rel="noreferrer">X</a></li>
          </ul>
        </div>
        <div>
          <h3>Newsletter</h3>
          <p style={{ margin: "0 0 10px" }}>Berlangganan untuk kabar rilisan terbaru.</p>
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
        <span>© {new Date().getFullYear()} Dug Press</span>
      </div>
    </footer>
  );
}
