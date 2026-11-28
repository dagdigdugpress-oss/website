import Image from "next/image";
import BookCover from "./BookCover";
import type { Product } from "@/lib/data";

/** Kotak abu muda 1:1 dengan foto/sampul buku di tengah (ukuran seragam). */
export default function ProductMedia({ product, sizes }: { product: Product; sizes?: string }) {
  return (
    <div className="product-media">
      {product.soldOut && <span className="badge">Sold Out</span>}
      {product.image ? (
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes={sizes ?? "(min-width:1280px) 16vw, (min-width:1024px) 25vw, 50vw"}
          className="product-img"
        />
      ) : (
        <div className="cover-wrap">
          <BookCover cover={product.cover} />
        </div>
      )}
    </div>
  );
}
