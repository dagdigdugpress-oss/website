"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import ProductMedia from "./ProductMedia";
import { useCart } from "./CartProvider";
import { formatPrice, getProduct, settings } from "@/lib/data";

const ADMIN_WA = settings.adminWhatsapp || "6281234567890";
const BANK_NAME = (settings as { bankName?: string }).bankName || "BCA";
const BANK_ACCOUNT = (settings as { bankAccount?: string }).bankAccount || "1234567890";
const BANK_HOLDER = (settings as { bankHolder?: string }).bankHolder || "Dug Press";
const WEB3FORMS_KEY = "214f7577-a079-430e-9dfe-59ad0236436f";

type Step = "cart" | "checkout" | "success";
type LastOrder = {
  name: string;
  address: string;
  itemsText: string;
  totalFormatted: string;
  proofName: string;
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
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [proofPreview, setProofPreview] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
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

    if (!cleanName || !cleanWa || !cleanAddr || !proofFile) {
      setError("Mohon lengkapi Nama Lengkap, Nomor WhatsApp, Alamat Pengiriman, dan upload Bukti Pembayaran.");
      return;
    }

    const detailPesanan = items
      .map((item) => `- ${item.product.title} (${item.qty}x) : ${formatPrice(item.product.price * item.qty)}`)
      .join("\n");

    setError(null);
    setLoading(true);

    try {
      // 1. Kirim pesanan + lampiran foto bukti pembayaran ke Email
      const formData = new FormData();
      formData.append("access_key", WEB3FORMS_KEY);
      formData.append("subject", `Pesanan Baru D.U.G - ${cleanName}`);
      formData.append("from_name", "D.U.G Web Store");
      formData.append("Nama_Pembeli", cleanName);
      formData.append("Nomor_WhatsApp", cleanWa);
      formData.append("Alamat_Pengiriman", cleanAddr);
      formData.append("Catatan", cleanNote || "-");
      formData.append("Detail_Pesanan", detailPesanan);
      formData.append("Total_Bayar", totalFormatted);
      formData.append("Rekening_Tujuan", `${BANK_NAME} ${BANK_ACCOUNT} a.n. ${BANK_HOLDER}`);
      formData.append("Bukti_Pembayaran", proofFile.name);
      formData.append("attachment", proofFile);

      // Utamakan endpoint Gmail SMTP (mendukung lampiran foto gratis)
      const gmailRes = await fetch("/api/order-email", { method: "POST", body: formData });
      const gmailData = (await gmailRes.json()) as { ok?: boolean; fallback?: boolean; error?: string };

      if (!gmailData.ok) {
        if (!gmailData.fallback) {
          throw new Error(gmailData.error || "Gagal mengirim email pesanan.");
        }

        // Fallback ke Web3Forms jika GMAIL_USER / GMAIL_APP_PASSWORD belum diisi di Vercel
        let res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { Accept: "application/json" },
          body: formData,
        });
        let data = (await res.json()) as { success?: boolean; message?: string };

        if ((!res.ok || !data.success) && /pro|upgrade|file|attach/i.test(data.message || "")) {
          res = await fetch("https://api.web3forms.com/submit", {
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
              Rekening_Tujuan: `${BANK_NAME} ${BANK_ACCOUNT} a.n. ${BANK_HOLDER}`,
              Bukti_Pembayaran: proofFile.name,
            }),
          });
          data = (await res.json()) as { success?: boolean; message?: string };
        }

        if (!res.ok || !data.success) {
          throw new Error(data.message || "Gagal mengirim pesanan. Silakan coba lagi.");
        }
      }

      // 2. Kirim notifikasi teks otomatis ke WhatsApp admin via Fonnte (non-blocking)
      const waNotifText = [
        `*PESANAN BARU D.U.G*`,
        `Nama: ${cleanName}`,
        `WA Pembeli: ${cleanWa}`,
        ``,
        `Pesanan:`,
        detailPesanan,
        ``,
        `Total: ${totalFormatted}`,
        `Alamat: ${cleanAddr}`,
        `Catatan: ${cleanNote || "-"}`,
        `Bukti Transfer: ${proofFile.name} (cek email)`,
      ].join("\n");

      fetch("/api/notify-wa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target: ADMIN_WA, message: waNotifText }),
      }).catch(() => {});

      setLastOrder({
        name: cleanName,
        address: cleanAddr,
        itemsText: detailPesanan,
        totalFormatted,
        proofName: proofFile.name,
      });
      cart.clear();
      setName("");
      setWhatsapp("");
      setAddress("");
      setNote("");
      setProofFile(null);
      setProofPreview(null);
      setStep("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan jaringan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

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

          <div className="checkout-bank">
            <div className="checkout-summary-title">Pembayaran Transfer Bank</div>
            <div className="checkout-bank-row">
              <div>
                <div className="checkout-bank-name">{BANK_NAME}</div>
                <div className="checkout-bank-acc">{BANK_ACCOUNT}</div>
                <div className="checkout-bank-holder">a.n. {BANK_HOLDER}</div>
              </div>
              <button
                type="button"
                className="checkout-copy-btn"
                onClick={() => {
                  navigator.clipboard.writeText(BANK_ACCOUNT);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
              >
                {copied ? "Tersalin" : "Salin"}
              </button>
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

            <div className="checkout-field">
              <span>Upload Bukti Pembayaran *</span>
              <label className="checkout-upload">
                <input
                  type="file"
                  accept="image/*"
                  className="checkout-file-input"
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null;
                    if (file) {
                      if (!/^image\/(jpeg|png|webp)$/i.test(file.type)) {
                        setError("Format bukti pembayaran harus JPG, PNG, atau WebP.");
                        e.target.value = "";
                        return;
                      }
                      if (file.size > 5 * 1024 * 1024) {
                        setError("Ukuran foto bukti pembayaran maksimal 5 MB.");
                        e.target.value = "";
                        return;
                      }
                      setError(null);
                    }
                    setProofFile(file);
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = () => setProofPreview(String(reader.result || ""));
                      reader.readAsDataURL(file);
                    } else {
                      setProofPreview(null);
                    }
                  }}
                />
                <span>{proofFile ? proofFile.name : "Pilih foto bukti transfer (JPG/PNG)"}</span>
              </label>
              {proofPreview && (
                <div className="checkout-proof-preview">
                  <img src={proofPreview} alt="Preview bukti pembayaran" />
                  <button
                    type="button"
                    className="checkout-back"
                    onClick={() => {
                      setProofFile(null);
                      setProofPreview(null);
                    }}
                  >
                    Hapus foto
                  </button>
                </div>
              )}
            </div>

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
            Terima kasih{lastOrder ? `, ${lastOrder.name}` : ""}. Pesanan dan bukti pembayaran Anda sudah
            diterima dan diteruskan otomatis ke tim D.U.G. Kami akan segera menghubungi Anda via WhatsApp.
          </p>
          <button type="button" className="btn-block" onClick={handleClose}>
            Tutup
          </button>
        </div>
      )}
    </aside>
  );
}
