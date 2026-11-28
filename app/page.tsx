import Image from "next/image";
import Link from "next/link";
import { ProductSection } from "@/components/ProductSection";
import HeroSlider from "@/components/HeroSlider";
import { allBooks, dugPressBooks, hero, merch, news, sampleSale, vouchers } from "@/lib/data";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero wrap">
        {hero.map((h, idx) => (
          <HeroSlider key={h.href} {...h} priority delay={idx * 2000} />
        ))}
      </section>

      <ProductSection title="All Books" products={allBooks} href="/collections/all-books" limit={18} />

      {/* Brand statement */}
      <p className="statement wrap">
        Dug Press adalah penerbit independen dan toko buku online yang berfokus pada desain dan budaya
        visual. Kami memproduksi dan mengkurasi koleksi buku dari seluruh dunia.
      </p>

      {/* News */}
      <section className="wrap">
        <div className="section-head">
          <h2 className="section-title sm">News</h2>
          <Link href="/news" className="pill">More News</Link>
        </div>
        <div className="news-grid">
          {news.map((n) => (
            <Link key={n.slug} href={`/news/${n.slug}`} className="news-card">
              <div className="news-media">
                <Image src={n.image} alt={n.title} fill sizes="(min-width:1024px) 25vw, (min-width:768px) 50vw, 80vw" />
              </div>
              <div className="news-date">{n.date}</div>
              <div className="news-title">{n.title}</div>
            </Link>
          ))}
        </div>
      </section>

      <ProductSection title="Dug Press Books" products={dugPressBooks} href="/collections/dug-press-books" />
      <ProductSection title="Vouchers" products={vouchers} href="/collections/vouchers" />
      <ProductSection title="Merch" products={merch} href="/collections/merch" />
      <ProductSection title="Sample Sale" products={sampleSale} href="/collections/sample-sale" />
    </>
  );
}
