"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import ProductMedia from "./ProductMedia";
import { useCart } from "./CartProvider";
import { formatPrice, getProduct } from "@/lib/data";

// Ganti dengan nomor WhatsApp admin D.U.G (format internasional tanpa +, mis. 6281234567890)
const ADMIN_WA = "6281234567890";
const WEB3FORMS_KEY = "214f7577-a079-430e-9dfe-59ad0236436f";

type Step = "cart" | "checkout" | "success";
type LastOrder = {
  name: string;
  address: string;
  itemsText: string;
  totalFormatted: string;
};

const CloseIcon = (
  <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
    <path d="M6 6l16 16M22 6L6 22" />
  </svg>
);

export default function CartDrawer({ onClose }: { onClose: () => void }) {
  const cart = useCart();
  const [step, setStep] = useState<Step>("cart");
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastOrder, setLastOrder] = useState<LastOrder | null>(null);

  const items = cart.lines
    .map((l) => {
      const product = getProduct(l.handle);
      return product ? { ...l, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const total = items.reduce((s, item) => s + item.product.price * item.qty, 0);
  const totalFormatted = formatPrice(total);

  const handleClose = () => {
    if (step === "success") {
      setStep("cart");
      setLastOrder(null);
    }
    setError(null);
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;

    const cleanName = name.trim();
    const cleanWa = whatsapp.trim();
    const cleanAddr = address.trim();
    const cleanNote = note.trim();

    if (!cleanName || !cleanWa || !cleanAddr) {
      setError("Mohon lengkapi Nama Lengkap, Nomor WhatsApp, dan Alamat Pengiriman.");
      return;
    }

    const detailPesanan = items
      .map((item) => `- ${item.product.title} (${item.qty}x) : ${formatPrice(item.product.price * item.qty)}`)
      .join("\n");

    setError(null);
    setLoading(true);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Pesanan Baru D.U.G - ${cleanName}`,
          from_name: "D.U.G Web Store",
          Nama_Pembeli: cleanName,
          Nomor_WhatsApp: cleanWa,
          Alamat_Pengiriman: cleanAddr,
          Catatan: cleanNote || "-",
          Detail_Pesanan: detailPesanan,
          Total_Bayar: totalFormatted,
        }),
      });

      const data = (await res.json()) as { success?: boolean; message?: string };
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Gagal mengirim pesanan. Silakan coba lagi.");
      }

      setLastOrder({
        name: cleanName,
        address: cleanAddr,
        itemsText: detailPesanan,
        totalFormatted,
      });
      cart.clear();
      setName("");
      setWhatsapp("");
      setAddress("");
      setNote("");
      setStep("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan jaringan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  const waLink = lastOrder
    ? `https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(
        [
          `Halo tim D.U.G, saya ingin konfirmasi pesanan:`,
          ``,
          `Nama: ${lastOrder.name}`,
          `Pesanan:`,
          lastOrder.itemsText,
          ``,
          `Total Bayar: ${lastOrder.totalFormatted}`,
          `Alamat Pengiriman: ${lastOrder.address}`,
        ].join("\n"),
      )}`
    : "#";

  return (
    <aside className={`drawer${cart.open ? " open" : ""}`} aria-hidden={!cart.open}>
      <div className="drawer-head">
        <span className="drawer-title">
          {step === "cart" && `Keranjang (${cart.count})`}
          {step === "checkout" && "Checkout"}
          {step === "success" && "Pesanan Diterima!"}
        </span>
        <button className="icon-btn" aria-label="Tutup keranjang" onClick={handleClose}>
          {CloseIcon}
        </button>
      </div>

      {step === "cart" && (
        <>
          <div className="cart-items">
            {items.length === 0 && <p>Keranjang Anda masih kosong.</p>}
            {items.map(({ handle, qty, product }) => (
              <div className="cart-item" key={handle}>
                <ProductMedia product={product} sizes="90px" />
                <div>
                  <Link href={`/products/${product.handle}`} onClick={handleClose}>
                    {product.title}
                  </Link>
                  <div>{formatPrice(product.price)}</div>
                  <div className="qty">
                    <button aria-label="Kurangi" onClick={() => cart.update(handle, qty - 1)}>−</button>
                    <span>{qty}</span>
                    <button aria-label="Tambah" onClick={() => cart.update(handle, qty + 1)}>+</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {items.length > 0 && (
            <div className="cart-foot">
              <div className="cart-total">
                <span>Subtotal</span>
                <span>{totalFormatted}</span>
              </div>
              <button
                className="btn-block"
                onClick={() => {
                  setError(null);
                  setStep("checkout");
                }}
              >
                Checkout
              </button>
            </div>
          )}
        </>
      )}

      {step === "checkout" && (
        <div className="checkout-scroll">
          <button
            type="button"
            className="checkout-back"
            onClick={() => {
              setError(null);
              setStep("cart");
            }}
          >
            ← Kembali ke Keranjang
          </button>

          <div className="checkout-summary">
            <div className="checkout-summary-title">Ringkasan Pesanan</div>
            <div className="checkout-summary-list">
              {items.map(({ handle, qty, product }) => (
                <div className="checkout-summary-row" key={handle}>
                  <span>
                    {product.title} ({qty}x)
                  </span>
                  <span>{formatPrice(product.price * qty)}</span>
                </div>
              ))}
            </div>
            <div className="checkout-summary-total">
              <span>Total Harga</span>
              <span>{totalFormatted}</span>
            </div>
          </div>

          <form className="checkout-form" onSubmit={handleSubmit} noValidate>
            <label className="checkout-field">
              <span>Nama Lengkap *</span>
              <input
                type="text"
                className="checkout-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>

            <label className="checkout-field">
              <span>Nomor WhatsApp *</span>
              <input
                type="tel"
                className="checkout-input"
                placeholder="0812xxxxxxxx"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                required
              />
            </label>

            <label className="checkout-field">
              <span>Alamat Pengiriman Lengkap *</span>
              <textarea
                rows={3}
                className="checkout-textarea"
                placeholder="Jalan, nomor rumah, kecamatan, kota, kode pos"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </label>

            <label className="checkout-field">
              <span>Catatan Pesanan (opsional)</span>
              <input
                type="text"
                className="checkout-input"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </label>

            {error && (
              <div className="checkout-error" role="alert">
                {error}
              </div>
            )}

            <button type="submit" className="btn-block" disabled={loading}>
              {loading ? "Mengirim Pesanan..." : "Konfirmasi Pesanan"}
            </button>
          </form>
        </div>
      )}

      {step === "success" && (
        <div className="checkout-success">
          <p className="checkout-success-msg">
            Terima kasih{lastOrder ? `, ${lastOrder.name}` : ""}. Pesanan Anda sudah diteruskan ke tim D.U.G.
            Silakan lanjutkan konfirmasi pembayaran dan pengiriman via WhatsApp.
          </p>
          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="btn-block checkout-wa-btn"
          >
            Konfirmasi via WhatsApp
          </a>
          <button type="button" className="pill checkout-close-btn" onClick={handleClose}>
            Tutup
          </button>
        </div>
      )}
    </aside>
  );
}
