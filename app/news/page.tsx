import Image from "next/image";
import Link from "next/link";
import { news } from "@/lib/data";

export default function NewsPage() {
  return (
    <section className="wrap" style={{ marginTop: 20 }}>
      <div className="section-head">
        <h1 className="section-title">News</h1>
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
  );
}
