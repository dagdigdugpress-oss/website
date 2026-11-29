"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Mengatur efek scroll global:
 * - --scroll-progress (0..1) untuk progress bar & header
 * - --hero-parallax (px) untuk efek parallax gambar Hero
 * - --stmt-progress (0..1) untuk sticky scroll-linked animation pada pernyataan brand
 */
export function ScrollController() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    let raf = 0;

    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      root.style.setProperty("--scroll-progress", String(Math.min(1, Math.max(0, y / maxScroll))));
      root.dataset.scrolled = y > 20 ? "true" : "false";

      if (reduced) return;

      // Parallax pada gambar hero (bergerak lebih lambat dari konten depan)
      root.style.setProperty("--hero-parallax", `${Math.min(70, y * 0.12).toFixed(2)}px`);

      // Scroll-linked progress untuk sticky statement
      const stmtWrap = document.querySelector<HTMLElement>("[data-sticky-statement]");
      if (stmtWrap) {
        const rect = stmtWrap.getBoundingClientRect();
        const scrollable = Math.max(1, stmtWrap.offsetHeight - window.innerHeight);
        const p = Math.min(1, Math.max(0, -rect.top / scrollable));
        root.style.setProperty("--stmt-progress", p.toFixed(4));
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return <div className="scroll-progress" aria-hidden />;
}

/**
 * Scroll-triggered Fade-in + Slide-up saat elemen masuk ke layar.
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal${visible ? " is-visible" : ""} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
