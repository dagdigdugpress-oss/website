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
  gallery?: string[];
  status?: "published" | "draft";
  author?: string;
  category?: string;
  tags?: string[];
  content?: string;
  seoTitle?: string;
  seoDescription?: string;
};

export type HeroSlot = {
  href: string;
  caption: string;
  images: { src: string; alt: string }[];
};

export type UpcomingEvents = {
  enabled: boolean;
  title: string;
  text: string;
};

export type Contributor = {
  id: string;
  name: string;
  role: string;
  bio?: string;
  link?: string;
  photo?: string;
};

export type PeopleSettings = {
  aboutTitle?: string;
  aboutContent?: string;
  contributors?: Contributor[];
  contactIntro?: string;
  contactPhone?: string;
  contactAddress?: string;
  contactHours?: string;
  contactNote?: string;
};

export type ServiceSettings = {
  distributionTitle?: string;
  distributionContent?: string;
  collaborationTitle?: string;
  collaborationContent?: string;
  partnershipTitle?: string;
  partnershipContent?: string;
  programIntro?: string;
  programs?: ProgramItem[];
};

export type ProgramItem = {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  photo?: string;
  audience?: string;
  tools?: string;
  format?: string;
  place?: string;
  duration?: string;
};

export type NavLinkItem = {
  label: string;
  href: string;
};

export type FooterSettings = {
  shopLinks?: NavLinkItem[];
  infoLinks?: NavLinkItem[];
  newsletterText?: string;
  copyrightText?: string;
};

export type SocialLinkItem = {
  label: string;
  url: string;
};

export const formatPrice = (n: number) =>
  "Rp " + new Intl.NumberFormat("id-ID").format(n);

const rawContent = siteContent as unknown as {
  settings: typeof siteContent.settings;
  seo: typeof siteContent.seo;
  hero: HeroSlot[];
  upcomingEvents?: UpcomingEvents;
  people?: PeopleSettings;
  service?: ServiceSettings;
  navigation?: NavLinkItem[];
  footer?: FooterSettings;
  social?: SocialLinkItem[];
};

export const settings = rawContent.settings;
export const seo = rawContent.seo;
export const hero = rawContent.hero;
export const upcomingEvents = rawContent.upcomingEvents;
export const people = rawContent.people;
export const service = rawContent.service;
export const navigation = rawContent.navigation;
export const footer = rawContent.footer;
export const social = rawContent.social;

const rawAllBooks = siteContent.collections["all-books"] as Product[];
export const dugPressBooks = siteContent.collections["dug-press-books"] as Product[];
const seenAllBooks = new Set(rawAllBooks.map((p) => p.handle));
export const allBooks: Product[] = [
  ...rawAllBooks,
  ...dugPressBooks.filter((p) => !seenAllBooks.has(p.handle)),
];

export const vouchers = siteContent.collections.vouchers as Product[];
export const merch = siteContent.collections.merch as Product[];
export const sampleSale = siteContent.collections["sample-sale"] as Product[];

const uniqueByHandle = (list: Product[]) => {
  const seen = new Set<string>();
  return list.filter((p) => (seen.has(p.handle) ? false : (seen.add(p.handle), true)));
};

export const allProducts: Product[] = uniqueByHandle([
  ...allBooks,
  ...dugPressBooks,
  ...vouchers,
  ...merch,
  ...sampleSale,
]);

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
