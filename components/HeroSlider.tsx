"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type Props = {
  href: string;
  caption: string;
  images: { src: string; alt: string }[];
  interval?: number;
  delay?: number;
  priority?: boolean;
};

/** Gambar hero yang berganti otomatis (crossfade). */
export default function HeroSlider({ href, caption, images, interval = 4000, delay = 0, priority }: Props) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || images.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      setI((v) => (v + 1) % images.length);
      t = setInterval(() => setI((v) => (v + 1) % images.length), interval);
    }, interval + delay);
    return () => {
      clearTimeout(start);
      clearInterval(t);
    };
  }, [paused, images.length, interval, delay]);

  return (
    <div className="hero-item" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <Link href={href} className="hero-link">
        <div className="hero-media">
          {images.map((img, idx) => (
            <Image
              key={img.src}
              src={img.src}
              alt={img.alt}
              fill
              priority={priority && idx === 0}
              sizes="(min-width:768px) 50vw, 100vw"
              className={`hero-slide${idx === i ? " active" : ""}`}
            />
          ))}
        </div>
      </Link>
      <div className="hero-foot">
        <Link href={href} className="hero-caption">{caption}</Link>
        {images.length > 1 && (
          <div className="hero-dots">
            {images.map((img, idx) => (
              <button
                key={img.src}
                aria-label={`Gambar ${idx + 1}`}
                className={idx === i ? "active" : ""}
                onClick={() => setI(idx)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
