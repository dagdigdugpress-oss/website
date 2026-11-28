"use client";

import { useCart } from "./CartProvider";

export default function AddToCart({ handle, soldOut }: { handle: string; soldOut?: boolean }) {
  const { add } = useCart();
  return (
    <button className="btn-block" disabled={soldOut} onClick={() => add(handle)}>
      {soldOut ? "Sold Out" : "Tambah ke Keranjang"}
    </button>
  );
}
