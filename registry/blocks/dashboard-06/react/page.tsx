import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Progress } from "@/components/ui/progress";

const meters = [
  { name: "API requests", used: "8.4M", limit: "10M", percent: 84, status: "Near limit", note: "Resets in 9 days" },
  { name: "Object storage", used: "412 GB", limit: "1 TB", percent: 41, status: "Healthy", note: "Includes media & backups" },
  { name: "Active seats", used: "46", limit: "50", percent: 92, status: "Near limit", note: "4 seats remaining" },
  { name: "Build minutes", used: "1,080", limit: "1,000", percent: 100, status: "Over quota", note: "$0.02/min overage active" },
];

export default function Page() {
  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "66rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4">
        <div>
          <p className="fg-3 small mb-1">Plan: Scale · May 1 to May 31</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Usage and quotas
          </h1>
        </div>
        <Button variant="outline" size="sm">
          Manage plan limits
        </Button>
      </header>

      <Row className="g-4">
        {meters.map((meter) => (
          <Col key={meter.name} md={6}>
            <article className="border p-4 h-100 d-flex flex-column gap-3" style={{ borderRadius: "var(--radius)" }}>
              <div className="d-flex align-items-center justify-content-between gap-2">
                <h2 className="h6 mb-0">{meter.name}</h2>
                <Badge variant={meter.status === "Over quota" ? "destructive" : meter.status === "Near limit" ? "default" : "outline"}>
                  {meter.status}
                </Badge>
              </div>
              <div className="d-flex align-items-baseline justify-content-between">
                <strong className="h3 mb-0" style={{ letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>
                  {meter.used}
                </strong>
                <span className="fg-3 small font-monospace">of {meter.limit}</span>
              </div>
              <Progress value={meter.percent} aria-label={`${meter.name} usage: ${meter.percent}%`} />
              <span className="fg-3 small">{meter.note}</span>
            </article>
          </Col>
        ))}
      </Row>
    </main>
  );
}
