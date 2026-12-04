"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import CartDrawer from "./CartDrawer";
import { ProductCard } from "./ProductSection";
import { useCart } from "./CartProvider";
import { allProducts, navigation } from "@/lib/data";

const Icon = {
  menu: (
    <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M4 10h20M4 18h20" />
    </svg>
  ),
  search: (
    <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <circle cx="12.5" cy="12.5" r="7.5" />
      <path d="M18 18l6 6" />
    </svg>
  ),
  cart: (
    <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M4 11h20l-2.2 12H6.2L4 11z" />
      <path d="M9.5 11l4.5-7 4.5 7" />
    </svg>
  ),
  close: (
    <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M6 6l16 16M22 6L6 22" />
    </svg>
  ),
};

const defaultMenu = [
  { href: "/collections/all-books", label: "All Books" },
  { href: "/collections/merch", label: "Merch" },
  { href: "/news", label: "News" },
  { href: "/about", label: "About" },
  { href: "/service", label: "Our Program" },
  { href: "/contact", label: "Contact" },
];
const menu = navigation && navigation.length > 0 ? navigation : defaultMenu;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const cart = useCart();

  const closeAll = () => {
    setMenuOpen(false);
    setSearchOpen(false);
    cart.setOpen(false);
  };

  useEffect(() => {
    if (searchOpen) setTimeout(() => inputRef.current?.focus(), 50);
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeAll();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const anyOpen = menuOpen || searchOpen || cart.open;
  useEffect(() => {
    document.body.style.overflow = anyOpen ? "hidden" : "";
  }, [anyOpen]);

  const results = q.trim()
    ? allProducts.filter((p) => p.title.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 12)
    : [];

  return (
    <>
      <div className="accent-line" />
      <header className="site-header wrap">
        <Link href="/" className="logo" aria-label="Dug Press — Beranda">
          <Logo />
        </Link>
        <div className="header-icons">
          <button className="icon-btn" aria-label="Buka menu" onClick={() => setMenuOpen(true)}>
            {Icon.menu}
          </button>
          <button className="icon-btn" aria-label="Cari" onClick={() => setSearchOpen(true)}>
            {Icon.search}
          </button>
          <button className="icon-btn" aria-label="Keranjang" onClick={() => cart.setOpen(true)}>
            {Icon.cart}
            {cart.count > 0 && <span className="cart-count">{cart.count}</span>}
          </button>
        </div>
      </header>

      <div className={`overlay${anyOpen ? " open" : ""}`} onClick={closeAll} />

      {/* Menu drawer */}
      <aside className={`drawer${menuOpen ? " open" : ""}`} aria-hidden={!menuOpen}>
        <div className="drawer-head">
          <span className="drawer-title">Menu</span>
          <button className="icon-btn" aria-label="Tutup menu" onClick={() => setMenuOpen(false)}>
            {Icon.close}
          </button>
        </div>
        <ul className="menu-links">
          {menu.map((m) => (
            <li key={m.href}>
              <Link href={m.href} onClick={closeAll}>
                {m.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="menu-sub">
          <Link href="/about" onClick={closeAll}>About</Link>
          <Link href="/service" onClick={closeAll}>Our Program</Link>
          <Link href="/distribution" onClick={closeAll}>Distribution</Link>
          <Link href="/contact" onClick={closeAll}>Contact</Link>
        </div>
      </aside>

      {/* Search panel */}
      <div className={`search-panel${searchOpen ? " open" : ""}`} aria-hidden={!searchOpen}>
        <div className="drawer-head">
          <Link href="/" className="logo" onClick={closeAll} aria-label="Dug Press">
            <span style={{ display: "block", height: 66 }}><Logo /></span>
          </Link>
          <button className="icon-btn" aria-label="Tutup pencarian" onClick={() => setSearchOpen(false)}>
            {Icon.close}
          </button>
        </div>
        <input
          ref={inputRef}
          className="search-input"
          placeholder="Cari buku…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <div className="search-results">
          {q.trim() && results.length === 0 && <p>Tidak ada hasil untuk “{q}”.</p>}
          {results.length > 0 && (
            <div className="product-grid" onClick={closeAll}>
              {results.map((p) => (
                <ProductCard key={p.handle} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Cart drawer */}
      <CartDrawer onClose={closeAll} />
    </>
  );
}
