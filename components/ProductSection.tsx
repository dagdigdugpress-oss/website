import Link from "next/link";
import ProductMedia from "./ProductMedia";
import { ScrollReveal } from "./ScrollEffects";
import { formatPrice, type Product } from "@/lib/data";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.handle}`} className="product-card">
      <ProductMedia product={product} />
      <div className="product-info">
        <div className="product-title">{product.title}</div>
        <div>
          {formatPrice(product.price)}
          {product.compareAtPrice && (
            <span className="price-compare">{formatPrice(product.compareAtPrice)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}

export function ProductSection({
  title,
  products,
  href,
  limit,
}: {
  title: string;
  products: Product[];
  href?: string;
  limit?: number;
}) {
  const list = limit ? products.slice(0, limit) : products;
  return (
    <ScrollReveal>
      <section className="section wrap">
        <div className="section-head">
          <h2 className="section-title">{title}</h2>
          {href && (
            <Link href={href} className="pill">
              View all
            </Link>
          )}
        </div>
        <div className="product-grid">
          {list.map((p, idx) => (
            <ScrollReveal key={p.handle} delay={(idx % 6) * 50}>
              <ProductCard product={p} />
            </ScrollReveal>
          ))}
        </div>
      </section>
    </ScrollReveal>
  );
}
