import { CheckCircle2, CircleAlert } from "lucide-react";

import { Badge } from "@/components/ui/badge";

const services = [
  { name: "Web Application", region: "Global", uptime: "99.99%", status: "Operational", bars: 30, issueIndex: -1 },
  { name: "REST & GraphQL API", region: "Global", uptime: "99.98%", status: "Operational", bars: 30, issueIndex: -1 },
  { name: "Webhook Delivery", region: "eu-west", uptime: "99.41%", status: "Degraded", bars: 30, issueIndex: 27 },
  { name: "SSO & Directory Sync", region: "Global", uptime: "100.00%", status: "Operational", bars: 30, issueIndex: -1 },
];

const incidents = [
  { date: "May 2, 2026", title: "Elevated webhook retries in eu-west", status: "Monitoring", note: "Added worker capacity in Frankfurt. Delivery p99 is returning below 400ms." },
  { date: "Apr 19, 2026", title: "Scheduled storage maintenance", status: "Resolved", note: "Completed within the 20-minute window with zero data loss." },
];

export default function Page() {
  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto" style={{ maxWidth: "56rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4 mb-5">
        <div>
          <p className="fg-3 small mb-1">Acme Status</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Partial degradation in eu-west
          </h1>
        </div>
        <span className="fg-3 small" style={{ fontVariantNumeric: "tabular-nums" }}>
          Updated 12:40 UTC
        </span>
      </header>

      <section className="mb-6" aria-label="Service components">
        <ul className="list-unstyled mb-0">
          {services.map((service) => {
            const degraded = service.status !== "Operational";
            return (
              <li key={service.name} className="border-bottom py-4 d-flex flex-column gap-2">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
                  <div className="d-flex align-items-center gap-2">
                    {degraded ? <CircleAlert size={16} aria-hidden="true" /> : <CheckCircle2 size={16} aria-hidden="true" />}
                    <span className="fw-medium">{service.name}</span>
                    <span className="fg-3 small">{service.region}</span>
                  </div>
                  <div className="d-flex align-items-center gap-3">
                    <span className="fg-3 small font-monospace">{service.uptime}</span>
                    <Badge variant={degraded ? "destructive" : "outline"}>{service.status}</Badge>
                  </div>
                </div>
                <div className="d-flex gap-1" role="img" aria-label={`${service.name}: ${service.uptime} uptime over 30 days`}>
                  {Array.from({ length: service.bars }).map((_, i) => (
                    <span
                      key={i}
                      style={{
                        flex: 1,
                        height: "1.25rem",
                        borderRadius: "2px",
                        background:
                          i === service.issueIndex
                            ? "var(--destructive)"
                            : "color-mix(in oklch, var(--foreground) 22%, transparent)",
                      }}
                    />
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-label="Recent incidents">
        <h2 className="h4 mb-3">Recent incidents</h2>
        <div className="d-flex flex-column gap-4">
          {incidents.map((incident) => (
            <article key={incident.title} className="border-top pt-3">
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-1">
                <span className="fg-3 small">{incident.date}</span>
                <Badge variant="outline">{incident.status}</Badge>
              </div>
              <h3 className="h6 mb-1">{incident.title}</h3>
              <p className="fg-3 small mb-0">{incident.note}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
