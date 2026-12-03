"use client";

import { useEffect, useState } from "react";

/** Jam live zona waktu Jakarta (WIB, Asia/Jakarta). */
export default function JakartaClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const time = now
    ? new Intl.DateTimeFormat("id-ID", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      })
        .format(now)
        .replace(/\./g, ":")
    : "--:--:--";

  const date = now
    ? new Intl.DateTimeFormat("id-ID", {
        timeZone: "Asia/Jakarta",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(now)
    : "";

  return (
    <div className="jakarta-clock" aria-label="Waktu Jakarta saat ini">
      <span className="jakarta-clock-time">{time} WIB</span>
      <span className="jakarta-clock-sub">Jakarta, Indonesia{date ? ` · ${date}` : ""}</span>
    </div>
  );
}
