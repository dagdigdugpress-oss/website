import { notFound } from "next/navigation";
import { ProductSection } from "@/components/ProductSection";
import { collections } from "@/lib/data";

export function generateStaticParams() {
  return Object.keys(collections).map((handle) => ({ handle }));
}

export default async function CollectionPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const c = collections[handle];
  if (!c) notFound();
  return (
    <div style={{ marginTop: -40 }}>
      <ProductSection title={c.title} products={c.products} />
    </div>
  );
}
