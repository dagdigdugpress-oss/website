import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { news } from "@/lib/data";

export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

function formatArticleHtml(raw: string): string {
  const cleaned = raw
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/\son\w+=(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");
  if (/<[a-z][\s\S]*>/i.test(cleaned)) {
    return cleaned;
  }
  return cleaned
    .split(/\n\n+/)
    .map((p) => `<p>${p.replace(/\n/g, "<br/>")}</p>`)
    .join("");
}

export default async function NewsPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = news.find((n) => n.slug === slug);
  if (!post) notFound();

  const html = formatArticleHtml(
    post.content || "Cerita terbaru dari studio dan toko Dug Press.",
  );

  return (
    <article className="article-wrap wrap">
      <nav className="article-crumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>›</span>
        <Link href="/news">News</Link>
        {post.category && (
          <>
            <span>›</span>
            <span>{post.category}</span>
          </>
        )}
        <span>›</span>
        <span>{post.title}</span>
      </nav>

      <header className="article-head">
        <h1>{post.title}</h1>
        <div className="article-meta">
          by {post.author || "Tim Dug Press"} &nbsp;/&nbsp; {post.date}
        </div>
      </header>

      <div className="article-cover">
        <Image
          src={post.image}
          alt={post.title}
          fill
          priority
          sizes="(min-width:1024px) 960px, 100vw"
        />
      </div>

      <div
        className="article-body"
        dangerouslySetInnerHTML={{ __html: html }}
      />

      {post.gallery && post.gallery.length > 0 && (
        <div className="article-gallery">
          {post.gallery.map((src, idx) => (
            <div key={`${src}-${idx}`} className="article-gallery-item">
              <Image
                src={src}
                alt={`${post.title} — foto ${idx + 1}`}
                fill
                sizes="(min-width:768px) 380px, 100vw"
              />
            </div>
          ))}
        </div>
      )}

      {post.tags && post.tags.length > 0 && (
        <div className="article-tags">
          {post.tags.map((t) => (
            <span key={t} className="article-tag">
              #{t}
            </span>
          ))}
        </div>
      )}

      <div className="article-back">
        <Link href="/news" className="pill">
          ← Semua berita
        </Link>
      </div>
    </article>
  );
}
