import type { CSSProperties } from "react";

import { Button } from "@/components/ui/button";

const onDark = {
  "--bs-btn-color": "var(--foreground)",
  "--bs-btn-bg": "var(--background)",
  "--bs-btn-border-color": "var(--background)",
  "--bs-btn-hover-color": "var(--foreground)",
  "--bs-btn-hover-bg": "var(--background)",
  "--bs-btn-hover-border-color": "var(--background)",
} as CSSProperties;

export default function Page() {
  return (
    <section className="px-7 py-7" style={{ background: "var(--foreground)", color: "var(--background)" }}>
      <div className="d-flex flex-column md:flex-row align-items-start md:align-items-center justify-content-between gap-4">
        <h2 className="mb-0" style={{ color: "inherit", letterSpacing: "-0.03em", maxWidth: "28rem" }}>
          Start the project you are already late on
        </h2>
        <Button style={onDark}>Start free</Button>
      </div>
    </section>
  );
}
