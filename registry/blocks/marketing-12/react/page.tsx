import { Badge } from "@/components/ui/badge";

import styles from "./page.module.css";

export default function Page() {
  return (
    <section className="d-flex flex-column gap-4 px-7 py-11">
      <div className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <h2 className="mb-0" style={{ letterSpacing: "-0.03em" }}>
          The project, before the explanation
        </h2>
        <p className="fg-3 mb-0" style={{ maxWidth: "18rem" }}>
          Website redesign is on track. Twelve open, four in review, twenty-eight shipped.
        </p>
      </div>
      <div className={styles.window}>
        <div className={styles.chrome}>
          <span className={styles.dots} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className={styles.url}>app.acme.com/overview</span>
        </div>
        <div className="d-flex flex-column gap-4 p-4 lg:p-5">
          <div className="d-flex align-items-center justify-content-between gap-3">
            <p className="mb-0 h4">Website redesign</p>
            <Badge variant="secondary">On track</Badge>
          </div>
          <div className="d-grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              ["Open", "12"],
              ["In review", "4"],
              ["Shipped", "28"],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="fg-3 small mb-1">{label}</p>
                <p className="mb-0 fw-semibold" style={{ fontSize: "2.5rem", letterSpacing: "-0.04em", lineHeight: 1 }}>
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
