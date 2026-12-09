import { Wrench } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const steps = [
  ["01", "Read-only mode enabled", "Done"],
  ["02", "Primary database migration", "In progress"],
  ["03", "Smoke tests and traffic restore", "Queued"],
];

export default function Page() {
  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <section className="w-100 d-flex flex-column gap-5" style={{ maxWidth: "42rem" }}>
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3">
          <span className="d-inline-flex align-items-center gap-2 small fw-medium">
            <Wrench size={15} aria-hidden="true" />
            Scheduled maintenance
          </span>
          <Badge variant="outline">Window: 02:00 to 02:30 UTC</Badge>
        </div>

        <div>
          <h1
            className="mb-3"
            style={{
              fontSize: "clamp(2.25rem, 5vw, 3.25rem)",
              letterSpacing: "-0.045em",
              lineHeight: 0.98,
            }}
          >
            Back in about 15 minutes.
          </h1>
          <p className="fg-3 mb-0" style={{ lineHeight: 1.6 }}>
            We are upgrading the primary storage cluster in Frankfurt. Your projects and queued webhooks remain safe and
            will resume automatically once complete.
          </p>
        </div>

        <div className="d-flex flex-column gap-2">
          <div className="d-flex justify-content-between small">
            <span className="fw-medium">Upgrade progress</span>
            <span className="fg-3" style={{ fontVariantNumeric: "tabular-nums" }}>
              65%
            </span>
          </div>
          <Progress value={65} aria-label="Maintenance progress" />
        </div>

        <ol className="list-unstyled mb-0">
          {steps.map(([num, title, status]) => (
            <li key={num} className="border-top py-3 d-flex align-items-center justify-content-between gap-3 small">
              <div className="d-flex align-items-center gap-3">
                <span className="fg-3 font-monospace">{num}</span>
                <span className="fw-medium">{title}</span>
              </div>
              <Badge variant={status === "Done" ? "secondary" : status === "In progress" ? "default" : "outline"}>
                {status}
              </Badge>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
