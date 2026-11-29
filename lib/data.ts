import siteContent from "@/content/site-content.json";

export type CoverVariant =
  | "type"
  | "circle"
  | "dots"
  | "stripes"
  | "grid"
  | "spiral"
  | "box"
  | "set";

export type Cover = {
  bg: string;
  fg: string;
  accent?: string;
  label: string;
  sub?: string;
  variant: CoverVariant;
  ratio?: number;
};

export type Product = {
  handle: string;
  title: string;
  price: number;
  compareAtPrice?: number;
  soldOut?: boolean;
  description: string;
  cover: Cover;
  image?: string;
  seoTitle?: string;
  seoDescription?: string;
};

export type NewsPost = {
  slug: string;
  title: string;
  date: string;
  image: string;
  status?: "published" | "draft";
  content?: string;
  seoTitle?: string;
  seoDescription?: string;
};

export type HeroSlot = {
  href: string;
  caption: string;
  images: { src: string; alt: string }[];
};

export const formatPrice = (n: number) =>
  "Rp " + new Intl.NumberFormat("id-ID").format(n);

export const settings = siteContent.settings;
export const seo = siteContent.seo;
export const hero = siteContent.hero as HeroSlot[];

export const allBooks = siteContent.collections["all-books"] as Product[];
export const dugPressBooks = siteContent.collections["dug-press-books"] as Product[];
export const vouchers = siteContent.collections.vouchers as Product[];
export const merch = siteContent.collections.merch as Product[];
export const sampleSale = siteContent.collections["sample-sale"] as Product[];

export const allProducts: Product[] = [
  ...allBooks,
  ...dugPressBooks,
  ...vouchers,
  ...merch,
  ...sampleSale,
];

export const getProduct = (handle: string) =>
  allProducts.find((p) => p.handle === handle);

export const news = (siteContent.news as NewsPost[]).filter(
  (n) => n.status !== "draft",
);

export const collections: Record<string, { title: string; products: Product[] }> = {
  "all-books": { title: "All Books", products: allBooks },
  "dug-press-books": { title: "Dug Press Books", products: dugPressBooks },
  vouchers: { title: "Vouchers", products: vouchers },
  merch: { title: "Merch", products: merch },
  "sample-sale": { title: "Sample Sale", products: sampleSale },
};
