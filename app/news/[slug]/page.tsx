import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { news } from "@/lib/data";

export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

export default async function NewsPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = news.find((n) => n.slug === slug);
  if (!post) notFound();
  return (
    <article className="wrap pdp">
      <div className="news-media">
        <Image src={post.image} alt={post.title} fill priority sizes="(min-width:1024px) 55vw, 100vw" />
      </div>
      <div className="pdp-info">
        <p style={{ margin: "0 0 12px", color: "var(--color-muted)" }}>{post.date}</p>
        <h1>{post.title}</h1>
        <p className="pdp-desc">
          Cerita terbaru dari studio dan toko Dug Press. Konten berita nantinya bisa dikelola lewat MDX atau
          Sanity CMS.
        </p>
        <Link href="/news" className="pill">← Semua berita</Link>
      </div>
    </article>
  );
}
