# DESIGN.md — Dug Press (website penerbit & toko buku online)

> Referensi visual: counter-print.co.uk (minimalis, grid rapat, tipografi besar, gambar penuh warna di atas latar putih).
> Pakai file ini sebagai konteks/prompt untuk AI coding (Claude Code, Cursor, v0, dll).

---

## 1. Tech Stack (Framework)

| Bagian | Pilihan |
|---|---|
| Framework | **Next.js 15 (App Router) + TypeScript** |
| Styling | **Tailwind CSS v4** (pakai CSS variables untuk token di bawah) |
| Gambar | `next/image` (otomatis WebP/AVIF, lazy load) |
| Toko / keranjang | **Shopify Storefront API** (headless). Alternatif: Medusa.js atau Snipcart |
| Konten berita | MDX atau Sanity CMS |
| Deploy | Vercel |

Alternatif tanpa coding: **Shopify** dengan theme custom (Liquid). Layout di dokumen ini tetap bisa dipakai.

---

## 2. Design Tokens

```css
:root {
  --color-bg: #ffffff;
  --color-text: #1a1a1a;
  --color-muted: #6b6b6b;
  --color-card-bg: #f4f4f4;      /* kotak abu muda di belakang foto buku */
  --color-border: #1a1a1a;
  --color-accent-line: #a855f7;  /* garis ungu tipis di paling atas */

  --page-padding: 14px;          /* margin kiri-kanan halaman */
  --grid-gap: 10px;              /* jarak antar kolom/baris gambar */

  --font-sans: "Helvetica Neue", Helvetica, Arial, "Inter", sans-serif;
}
body { font-family: var(--font-sans); color: var(--color-text); background: var(--color-bg); }
```

**Aturan global**
- Satu font saja (sans-serif grotesk, gaya Helvetica). Tidak ada serif.
- Hanya 2 weight: Regular (400) dan Bold (700).
- Tanpa border-radius pada gambar dan kartu (sudut tajam). Radius penuh hanya untuk tombol pill.
- Tanpa shadow pada kartu. Shadow lembut hanya di bawah foto buku.
- Judul besar: `letter-spacing: -0.02em`.

---

## 3. Skala Tipografi (desktop ≥1280px)

| Elemen | Ukuran | Weight | Line-height | Catatan |
|---|---|---|---|---|
| Pernyataan brand (hero text) | **72px** (`clamp(36px, 5vw, 72px)`) | 700 | 1.1 | Lebar penuh, rata kiri |
| Judul section ("All Books", "News") | **26px** | 700 | 1.2 | |
| Caption gambar hero | **18px** | 400 | 1.3 | 14px di bawah gambar |
| Nama produk | **18px** | 400 | 1.25 | Maks 2 baris |
| Harga | **18px** | 400 | 1.25 | Format `£19.50 GBP` → untuk Indonesia: `Rp 250.000` |
| Tombol pill ("View all", "More News") | **18px** | 400 | 1 | |
| Link menu / teks kecil | **16px** | 400 | 1.4 | |

Mobile (<768px): pernyataan brand **36px**, judul section **22px**, teks lain **16px**.

---

## 4. Layout per Section

### 4.1 Top bar
- Garis tipis paling atas: tinggi **1px**, warna `--color-accent-line`.
- Header: tinggi **104px**, putih, padding kiri-kanan **14px**, tidak sticky-shadow.
- Kiri: logo (grid titik hitam) tinggi **66px**, lebar auto.
- Kanan: 3 ikon (menu hamburger, search, keranjang), ukuran ikon **28px**, jarak antar ikon **24px**, vertikal rata tengah.
- Menu hamburger membuka panel fullscreen / drawer kanan.

### 4.2 Hero (2 gambar besar berdampingan)
- Grid **2 kolom** sama lebar, gap **10px**, padding halaman **14px**.
- Tiap gambar: lebar **~932px** pada layar 1900px (= `calc((100vw - 38px) / 2)`), rasio **1:1** (persegi), `object-fit: cover`.
- Gambar kiri = kategori "All Books", gambar kanan = "Dug Press Books" (koleksi terbitan sendiri).
- Caption di bawah tiap gambar: 18px regular, margin-top **14px**. Seluruh gambar + caption adalah link.
- Mobile: 1 kolom (ditumpuk), rasio 4:5.

### 4.3 Section "All Books" (grid produk)
- Margin-top section: **60px**.
- Baris judul: judul kiri (26px bold), tombol **"View all"** kanan.
  - Tombol pill: tinggi **34px**, padding horizontal **14px**, border **1px solid #1a1a1a**, radius **999px**, background transparan, hover: background hitam, teks putih.
- Jarak judul ke grid: **30px**.
- Grid produk: **6 kolom**, gap **10px** (baris dan kolom), `grid-template-columns: repeat(6, 1fr)`.
  - Lebar kartu pada 1900px: **~304px**.
- Kotak gambar kartu: **persegi (1:1)**, background `--color-card-bg`, tanpa border.
  - Foto buku di tengah dengan lebar **±55–60%** dari kotak (sekitar 170px), `object-fit: contain`, bayangan halus: `filter: drop-shadow(0 8px 10px rgba(0,0,0,.18))`.
- Teks di bawah kotak: margin-top **10px**.
  - Nama produk 18px, harga 18px tepat di bawahnya (tanpa jarak tambahan).
- Jarak antar baris produk: **40px** setelah teks harga.
- Tampilkan **2 baris × 6 = 12–18 produk** di beranda.
- Hover kartu: foto naik halus (`translateY(-4px)`, 200ms), kursor pointer.

### 4.4 Pernyataan brand
- Margin-top **100px**, margin-bottom **70px**.
- Teks 72px bold, line-height 1.1, lebar penuh (padding 14px), maks ±4 baris.
- Contoh isi: "Dug Press adalah penerbit independen dan toko buku online yang berfokus pada desain dan budaya visual. Kami memproduksi dan mengkurasi koleksi buku dari seluruh dunia."

### 4.5 Section "News"
- Baris judul: "News" 22px bold kiri, tombol pill **"More News"** kanan (gaya sama seperti "View all").
- Jarak judul ke grid: **30px**.
- Grid **4 kolom**, gap **10px**; lebar kartu pada 1900px **~461px**.
- Gambar berita rasio **4:5** (potret), `object-fit: cover`, tanpa teks di atas gambar.
- Judul berita di bawah gambar: 18px regular, margin-top 10px (opsional, bisa dihilangkan seperti referensi).
- Tablet: 2 kolom. Mobile: scroll horizontal (snap) dengan lebar kartu 80vw.

### 4.6 Footer
- Margin-top **120px**, padding **40px 14px**.
- 4 kolom link (Shop, Info, Social, Newsletter), teks 16px.
- Input newsletter: tinggi 44px, border 1px hitam, tombol pill hitam.

---

## 5. Breakpoint & Grid Responsif

| Lebar layar | Grid produk | Hero | News | Padding |
|---|---|---|---|---|
| ≥1280px | 6 kolom | 2 kolom | 4 kolom | 14px |
| 1024–1279px | 4 kolom | 2 kolom | 4 kolom | 14px |
| 768–1023px | 3 kolom | 2 kolom | 2 kolom | 14px |
| <768px | 2 kolom | 1 kolom | scroll horizontal | 12px |

Gap tetap **10px** di semua ukuran layar.

---

## 6. Spesifikasi Gambar

| Jenis | Rasio | Ukuran file sumber | Format |
|---|---|---|---|
| Hero kiri/kanan | 1:1 | 1600 × 1600 px | WebP/AVIF, ≤300 KB |
| Foto buku (kartu produk) | bebas (transparan/latar putih) | 800 px sisi terpanjang | PNG/WebP transparan |
| Kotak kartu produk | 1:1 | 800 × 800 px | WebP |
| Gambar berita | 4:5 | 1200 × 1500 px | WebP |
| Logo | — | SVG | SVG |

- Semua gambar pakai `next/image` dengan `sizes` yang sesuai (mis. produk: `(min-width:1280px) 16vw, (min-width:1024px) 25vw, 50vw`).
- Hero: `priority` (tanpa lazy load). Gambar lain: lazy.
- Wajib isi atribut `alt`.

---

## 7. Interaksi & Animasi
- Transisi 200ms `ease-out` untuk hover.
- Link: tanpa underline, hover → underline 1px.
- Fokus keyboard: outline 2px hitam, offset 2px.
- Tidak ada animasi parallax atau slider otomatis.

---

## 8. Struktur Halaman Beranda (sesuai counter-print.co.uk)
1. Garis ungu 1px
2. Header (logo, menu, search, keranjang)
3. Hero 2 gambar + caption (All Books, Dug Press Books)
4. Section "All Books" + tombol View all (produk habis diberi label "Sold Out")
5. Pernyataan brand besar
6. Section "News" (4 postingan, ada tanggal) + tombol More News
7. Section "Dug Press Books" (grid produk, gaya sama seperti All Books)
8. Section "Vouchers" (voucher cetak dan digital)
9. Section "Merch" (print, topi, bookmark, pin, mug, kartu)
10. Section "Sample Sale" (buku diskon dengan cacat minor)
11. Section "Vinyl" (opsional, boleh dihapus)
12. Newsletter (input email + tombol Subscribe)
13. Footer: link sosial (Instagram, Pinterest, dll), halaman (About, Contact, Distribution, Terms, News), pemilih negara/mata uang, ikon metode pembayaran, copyright

---

## 9. Prompt Siap Pakai (copy ke AI coding)

```
Buat website penerbit & toko buku online bernama "Dug Press" memakai Next.js 15
(App Router, TypeScript) dan Tailwind CSS v4. Ikuti DESIGN.md di repo ini secara
persis: font Helvetica Neue/Arial, hanya weight 400 dan 700, tanpa border-radius
kecuali tombol pill, padding halaman 14px, gap grid 10px.

Halaman beranda berisi: header 104px (logo kiri, ikon menu/search/keranjang kanan),
hero 2 gambar persegi berdampingan dengan caption, section "All Books" berisi grid
6 kolom (kartu persegi background #f4f4f4 dengan foto buku di tengah + nama + harga
18px), pernyataan brand 72px bold, section "News" grid 4 kolom gambar 4:5, dan footer.
Buat responsif sesuai tabel breakpoint. Gunakan next/image. Data produk dummy dulu
(12 buku), siapkan struktur untuk integrasi Shopify Storefront API nanti.
```
