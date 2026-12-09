"use client";

import { useEffect, useState } from "react";

const start = 12 * 86400 + 4 * 3600 + 18 * 60;

function parts(total: number) {
  return [
    Math.floor(total / 86400),
    Math.floor((total % 86400) / 3600),
    Math.floor((total % 3600) / 60),
    total % 60,
  ];
}

export default function Page() {
  const [left, setLeft] = useState(start);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setLeft((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(id);
  }, []);

  const [days, hours, minutes, seconds] = parts(left);
  const clock = [days, hours, minutes, seconds].map((value) => String(value).padStart(2, "0")).join(":");

  return (
    <section className="px-7 py-11">
      <p className="fg-3 mb-2">Spring release</p>
      <p className="mb-2 fw-semibold" role="timer" aria-label={`${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`} style={{ fontSize: "clamp(3rem, 10vw, 6rem)", letterSpacing: "-0.06em", lineHeight: 0.9, fontVariantNumeric: "tabular-nums" }}>
        {clock}
      </p>
      <p className="mb-0">Days, hours, minutes, seconds.</p>
    </section>
  );
}
