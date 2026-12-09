"use client";

import { useEffect, useState } from "react";

import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar";

export default function Page() {
  const [teams, setTeams] = useState(12480);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setTeams((value) => value + 1), 1600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="d-flex flex-column align-items-start gap-4 px-7 py-11">
      <p className="mb-0 fw-semibold" style={{ fontSize: "clamp(3.5rem, 10vw, 6.5rem)", letterSpacing: "-0.06em", lineHeight: 0.9, fontVariantNumeric: "tabular-nums" }}>
        {teams.toLocaleString("en-US")}
      </p>
      <div className="d-flex flex-wrap align-items-center gap-3">
        <AvatarGroup>
          <Avatar size="sm">
            <AvatarFallback>AO</AvatarFallback>
          </Avatar>
          <Avatar size="sm">
            <AvatarFallback>JK</AvatarFallback>
          </Avatar>
          <Avatar size="sm">
            <AvatarFallback>ML</AvatarFallback>
          </Avatar>
        </AvatarGroup>
        <p className="mb-0" style={{ maxWidth: "18rem" }}>
          teams opened a project this month. The count moves as they do.
        </p>
      </div>
    </section>
  );
}
