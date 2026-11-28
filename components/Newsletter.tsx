"use client";

import { useState } from "react";

export default function Newsletter() {
  const [done, setDone] = useState(false);
  return (
    <section className="newsletter wrap" id="newsletter">
      <h2>Dapatkan kabar buku baru, rilisan terbatas, dan sample sale langsung di inbox Anda.</h2>
      {done ? (
        <p style={{ fontSize: 18 }}>Terima kasih! Anda sudah terdaftar.</p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
        >
          <input className="input" type="email" required placeholder="Alamat email" aria-label="Alamat email" />
          <button className="pill pill-dark" type="submit">Subscribe</button>
        </form>
      )}
    </section>
  );
}
