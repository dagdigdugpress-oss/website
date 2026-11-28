import Link from "next/link";
import { notFound } from "next/navigation";
import ProductMedia from "@/components/ProductMedia";
import AddToCart from "@/components/AddToCart";
import { ProductSection } from "@/components/ProductSection";
import { allBooks, allProducts, formatPrice, getProduct } from "@/lib/data";

export function generateStaticParams() {
  return allProducts.map((p) => ({ handle: p.handle }));
}

export default async function ProductPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const p = getProduct(handle);
  if (!p) notFound();
  const related = allBooks.filter((b) => b.handle !== p.handle).slice(0, 6);

  return (
    <>
      <div className="pdp wrap">
        <div className="pdp-media">
          <ProductMedia product={p} sizes="(min-width:1024px) 55vw, 100vw" />
        </div>
        <div className="pdp-info">
          <p style={{ margin: "0 0 12px" }}>
            <Link href="/collections/all-books">All Books</Link>
          </p>
          <h1>{p.title}</h1>
          <div className="pdp-price">
            {formatPrice(p.price)}
            {p.compareAtPrice && <span className="price-compare">{formatPrice(p.compareAtPrice)}</span>}
          </div>
          <p className="pdp-desc">{p.description}</p>
          <AddToCart handle={p.handle} soldOut={p.soldOut} />
        </div>
      </div>
      <ProductSection title="Anda mungkin juga suka" products={related} href="/collections/all-books" />
    </>
  );
}
