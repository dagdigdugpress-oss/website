import Image from "next/image";
import Link from "next/link";
import { ProductSection } from "@/components/ProductSection";
import HeroSlider from "@/components/HeroSlider";
import { allBooks, hero, merch, news, settings, upcomingEvents } from "@/lib/data";

export default function Home() {
  const showEvents = Boolean(upcomingEvents?.enabled && upcomingEvents.text?.trim());
  return (
    <>
      {/* Hero */}
      <section className="hero wrap">
        {hero.map((h, idx) => (
          <HeroSlider key={h.href} {...h} priority delay={idx * 2000} />
        ))}
      </section>

      {showEvents && upcomingEvents && (
        <section className="events-section wrap" aria-label={upcomingEvents.title || "Upcoming Events"}>
          <h2 className="section-title">{upcomingEvents.title || "Upcoming Events"}</h2>
          <div className="events-marquee">
            <div className="events-track">
              <span>{upcomingEvents.text}</span>
              <span aria-hidden="true">{upcomingEvents.text}</span>
              <span aria-hidden="true">{upcomingEvents.text}</span>
              <span aria-hidden="true">{upcomingEvents.text}</span>
            </div>
          </div>
        </section>
      )}

      <ProductSection title="All Books" products={allBooks} href="/collections/all-books" limit={18} />

      {/* Brand statement */}
      <p className="statement wrap">{settings.brandStatement}</p>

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

      <ProductSection title="Merch" products={merch} href="/collections/merch" />
    </>
  );
}
