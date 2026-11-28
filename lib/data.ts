// Data dummy. Struktur dibuat mirip Shopify Storefront API (handle, title, price, image)
// agar mudah diganti dengan data asli lewat lib/shopify.ts nanti.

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
  /** rasio tinggi/lebar sampul, default 1.3 */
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
  /** opsional: foto asli (URL / path di /public). Jika ada, menggantikan cover CSS. */
  image?: string;
};

export type NewsPost = {
  slug: string;
  title: string;
  date: string;
  image: string;
};

export const formatPrice = (n: number) =>
  "Rp " + new Intl.NumberFormat("id-ID").format(n);

const desc =
  "Buku pilihan tim kurator Dug Press. Dicetak dengan kualitas tinggi, cocok untuk desainer, ilustrator, dan pecinta budaya visual.";

export const allBooks: Product[] = [
  { handle: "planner-365-2027", title: "Planner 365 – 2027", price: 395000, description: desc,
    cover: { bg: "#2a3a8f", fg: "#ff5fc8", label: "365", variant: "spiral", ratio: 1.25 } },
  { handle: "poster-tokyo-1965", title: "Poster Tokyo 1965–1985", price: 1690000, description: desc,
    cover: { bg: "#111", fg: "#ff3b6b", accent: "#2ad1ff", label: "TOKYO", sub: "Poster Art", variant: "circle" } },
  { handle: "complete-works-yoko", title: "The Complete Works of Yoko", price: 3390000, description: desc,
    cover: { bg: "#21c7ff", fg: "#e01f3d", accent: "#2bd14a", label: "全集", sub: "Complete Works", variant: "dots", ratio: 1.4 } },
  { handle: "pop-life", title: "POP LIFE", price: 720000, description: desc,
    cover: { bg: "#f2efe6", fg: "#1c2ea3", label: "POP", variant: "circle", ratio: 1 } },
  { handle: "music-typefaces-vol-2", title: "Music Typefaces Vol. 2", price: 680000, description: desc,
    cover: { bg: "#1531c9", fg: "#ffffff", accent: "#cfd6ff", label: "MXTP 2", variant: "grid", ratio: 1.15 } },
  { handle: "brand-83", title: "Brand 83", price: 450000, description: desc,
    cover: { bg: "#f6e27a", fg: "#c0392b", accent: "#f4b6a6", label: "brand", sub: "83", variant: "box", ratio: 1.2 } },
  { handle: "encyclopedia-movie-cats", title: "The Encyclopedia of Movie Cats", price: 800000, description: desc,
    cover: { bg: "#151515", fg: "#ffffff", accent: "#d9d9d9", label: "MOVIE CATS", variant: "type", ratio: 1.3 } },
  { handle: "faces-of-ecstasy", title: "Faces of Ecstasy", price: 1600000, description: desc,
    cover: { bg: "#f7f5ef", fg: "#e94f8a", accent: "#29b36b", label: "", variant: "dots", ratio: 1.3 } },
  { handle: "videogame-architecture", title: "Videogame Architecture", price: 900000, description: desc,
    cover: { bg: "#ffe14d", fg: "#1a1a1a", accent: "#ff4fd8", label: "VIDEOGAME ARCHITECTURE", variant: "stripes", ratio: 1.3 } },
  { handle: "tat-graphic-ephemera", title: "TAT*: Inspirational Graphic Ephemera", price: 900000, soldOut: true, description: desc,
    cover: { bg: "#ffffff", fg: "#d61f2c", accent: "#1d2a8f", label: "POP tat*", variant: "type", ratio: 1.35 } },
  { handle: "colorama-archive", title: "Colorama Archive", price: 2500000, description: desc,
    cover: { bg: "#ffc20e", fg: "#e2231a", label: "K", variant: "box", ratio: 0.8 } },
  { handle: "holiday-exotica", title: "Holiday Exotica", price: 540000, description: desc,
    cover: { bg: "#d9cfae", fg: "#2b2b2b", accent: "#ffffff", label: "Holiday Exotica", variant: "grid", ratio: 1.3 } },
  { handle: "towards-light", title: "Towards Light: A Philosophy of Life and Architecture", price: 500000, description: desc,
    cover: { bg: "#8e958a", fg: "#f2f2f2", label: "Towards Light", variant: "type", ratio: 1.35 } },
  { handle: "living-japanese-house", title: "Living in a Japanese House", price: 800000, description: desc,
    cover: { bg: "#a9b48e", fg: "#c0392b", label: "Japanese House", variant: "stripes", ratio: 1.3 } },
  { handle: "inclusive-design-values", title: "Guiding Principles for Inclusive Design Values", price: 600000, description: desc,
    cover: { bg: "#fff200", fg: "#111", accent: "#35c46b", label: "GUIDING PRINCIPLES", variant: "type", ratio: 1.3 } },
  { handle: "abandoning-a-cat", title: "Abandoning a Cat", price: 300000, description: desc,
    cover: { bg: "#e5481f", fg: "#111", accent: "#ffd27a", label: "MURAKAMI", variant: "circle", ratio: 1.45 } },
  { handle: "spirited-film-comic", title: "Spirited Film Comic", price: 560000, description: desc,
    cover: { bg: "#7a1d2b", fg: "#ffe9c2", accent: "#ff9f43", label: "SPIRITED", variant: "dots", ratio: 1.4 } },
  { handle: "logo-book-set", title: "Logo Book Set", price: 1400000, description: desc,
    cover: { bg: "#e9e9e9", fg: "#111", label: "logo", variant: "set", ratio: 0.8 } },
];

export const dugPressBooks: Product[] = [
  { handle: "animal-logo", title: "Animal Logo", price: 450000, description: desc,
    cover: { bg: "#c9c9cc", fg: "#111", label: "logo", sub: "Animal", variant: "type", ratio: 1.3 } },
  { handle: "monogram-logo", title: "Monogram Logo", price: 450000, description: desc,
    cover: { bg: "#ff4b3e", fg: "#111", label: "logo", sub: "Monogram", variant: "type", ratio: 1.3 } },
  { handle: "abstract-logo", title: "Abstract Logo", price: 450000, description: desc,
    cover: { bg: "#f7f7f7", fg: "#111", label: "logo", sub: "Abstract", variant: "type", ratio: 1.3 } },
  { handle: "alphabet-logo", title: "Alphabet Logo", price: 450000, description: desc,
    cover: { bg: "#e4ec3a", fg: "#111", label: "logo", sub: "Alphabet", variant: "type", ratio: 1.3 } },
  { handle: "shape-logo", title: "Shape Logo", price: 450000, soldOut: true, description: desc,
    cover: { bg: "#2f6bff", fg: "#fff", label: "logo", sub: "Shape", variant: "type", ratio: 1.3 } },
  { handle: "dug-press-reader", title: "Dug Press Reader No. 1", price: 280000, description: desc,
    cover: { bg: "#111", fg: "#fff", accent: "#a855f7", label: "DUG", sub: "Reader 01", variant: "dots", ratio: 1.3 } },
];

export const vouchers: Product[] = [
  { handle: "voucher-cetak-250", title: "Voucher Cetak", price: 250000, description: "Voucher fisik yang dikirim dalam amplop cantik.",
    cover: { bg: "#a855f7", fg: "#fff", label: "Rp 250K", sub: "Voucher", variant: "box", ratio: 0.62 } },
  { handle: "voucher-digital-500", title: "Voucher Digital", price: 500000, description: "Voucher digital, dikirim langsung via email.",
    cover: { bg: "#111", fg: "#fff", label: "Rp 500K", sub: "Voucher", variant: "box", ratio: 0.62 } },
  { handle: "voucher-cetak-1000", title: "Voucher Cetak Premium", price: 1000000, description: "Voucher fisik premium dengan kartu ucapan.",
    cover: { bg: "#ff5fc8", fg: "#111", label: "Rp 1JT", sub: "Voucher", variant: "box", ratio: 0.62 } },
];

export const merch: Product[] = [
  { handle: "print-not-hoarding", title: "Print: It's Not Hoarding", price: 350000, description: desc,
    cover: { bg: "#ff5a1f", fg: "#111", label: "IT'S NOT HOARDING", variant: "type", ratio: 1.4 } },
  { handle: "topi-we-love", title: "Topi We Love Our Customers", price: 320000, description: desc,
    cover: { bg: "#2f6bff", fg: "#fff", label: "WE ♥ OUR CUSTOMERS", variant: "circle", ratio: 1 } },
  { handle: "bookmark-set", title: "Set Bookmark (isi 5)", price: 75000, description: desc,
    cover: { bg: "#ffe14d", fg: "#111", accent: "#a855f7", label: "", variant: "stripes", ratio: 2.2 } },
  { handle: "pin-enamel", title: "Pin Enamel Dug Press", price: 85000, description: desc,
    cover: { bg: "#111", fg: "#fff", label: "DUG", variant: "circle", ratio: 1 } },
  { handle: "mug-dug", title: "Mug Dug Press", price: 150000, description: desc,
    cover: { bg: "#ffffff", fg: "#111", accent: "#a855f7", label: "DUG", variant: "dots", ratio: 0.9 } },
  { handle: "kartu-ucapan", title: "Kartu Ucapan (isi 8)", price: 120000, soldOut: true, description: desc,
    cover: { bg: "#35c46b", fg: "#fff", label: "Hello!", variant: "type", ratio: 0.72 } },
];

export const sampleSale: Product[] = [
  { handle: "sale-pop-life", title: "POP LIFE (Sample Sale)", price: 480000, compareAtPrice: 720000, description: "Cacat minor pada sudut sampul.",
    cover: { bg: "#f2efe6", fg: "#1c2ea3", label: "POP", variant: "circle", ratio: 1 } },
  { handle: "sale-brand-83", title: "Brand 83 (Sample Sale)", price: 300000, compareAtPrice: 450000, description: "Goresan ringan pada sampul belakang.",
    cover: { bg: "#f6e27a", fg: "#c0392b", accent: "#f4b6a6", label: "brand", sub: "83", variant: "box", ratio: 1.2 } },
  { handle: "sale-monogram", title: "Monogram Logo (Sample Sale)", price: 320000, compareAtPrice: 450000, description: "Penyok kecil pada punggung buku.",
    cover: { bg: "#ff4b3e", fg: "#111", label: "logo", sub: "Monogram", variant: "type", ratio: 1.3 } },
  { handle: "sale-holiday", title: "Holiday Exotica (Sample Sale)", price: 380000, compareAtPrice: 540000, description: "Noda kecil pada halaman pertama.",
    cover: { bg: "#d9cfae", fg: "#2b2b2b", accent: "#ffffff", label: "Holiday Exotica", variant: "grid", ratio: 1.3 } },
  { handle: "sale-videogame", title: "Videogame Architecture (Sample Sale)", price: 650000, compareAtPrice: 900000, description: "Sampul sedikit tergores.",
    cover: { bg: "#ffe14d", fg: "#1a1a1a", accent: "#ff4fd8", label: "VIDEOGAME ARCHITECTURE", variant: "stripes", ratio: 1.3 } },
  { handle: "sale-cat", title: "Abandoning a Cat (Sample Sale)", price: 200000, compareAtPrice: 300000, soldOut: true, description: "Sudut halaman terlipat.",
    cover: { bg: "#e5481f", fg: "#111", accent: "#ffd27a", label: "MURAKAMI", variant: "circle", ratio: 1.45 } },
];

export const allProducts: Product[] = [
  ...allBooks,
  ...dugPressBooks,
  ...vouchers,
  ...merch,
  ...sampleSale,
];

export const getProduct = (handle: string) =>
  allProducts.find((p) => p.handle === handle);

export const news: NewsPost[] = [
  { slug: "workshop-places-purwokerto", title: "Workshop zine: Places That You Should Go & Visit in Purwokerto", date: "18 November 2026", image: "/images/news-1.jpg" },
  { slug: "booth-art-book-fair", title: "Booth Dug Press di Art Book Fair", date: "10 November 2026", image: "/images/news-2.jpg" },
  { slug: "bertemu-pembaca", title: "Bertemu para pembaca dan kolektor zine", date: "2 November 2026", image: "/images/news-3.jpg" },
  { slug: "rilisan-baru-di-meja-kami", title: "Rilisan baru: Volume, Pasar Pleasure & 1000% Human", date: "25 Oktober 2026", image: "/images/news-4.jpg" },
];

export const hero = [
  {
    href: "/collections/all-books",
    caption: "All Books",
    images: [
      { src: "/images/hero-left.jpg", alt: "Pengunjung memegang zine di pameran buku" },
      { src: "/images/news-2.jpg", alt: "Pengunjung membaca zine di booth Dug Press" },
      { src: "/images/news-1.jpg", alt: "Workshop zine Dug Press di Purwokerto" },
    ],
  },
  {
    href: "/collections/dug-press-books",
    caption: "Dug Press Books",
    images: [
      { src: "/images/hero-right.jpg", alt: "Meja booth Dug Press berisi buku dan zine terbitan sendiri" },
      { src: "/images/news-3.jpg", alt: "Tim Dug Press bersama pembaca di booth" },
      { src: "/images/news-4.jpg", alt: "Tim Dug Press di depan meja rilisan baru" },
    ],
  },
];

export const collections: Record<string, { title: string; products: Product[] }> = {
  "all-books": { title: "All Books", products: allBooks },
  "dug-press-books": { title: "Dug Press Books", products: dugPressBooks },
  vouchers: { title: "Vouchers", products: vouchers },
  merch: { title: "Merch", products: merch },
  "sample-sale": { title: "Sample Sale", products: sampleSale },
};
