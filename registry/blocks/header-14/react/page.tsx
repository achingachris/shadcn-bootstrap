import { Download } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

const stats = [
  { label: "Requests", value: "1.2M", delta: "+8.4%" },
  { label: "Active teams", value: "248", delta: "+12" },
  { label: "Uptime", value: "99.98%", delta: "30 days" },
  { label: "Deploys", value: "36", delta: "This week" },
];

export default function Page() {
  return (
    <div className="d-flex min-vh-100 flex-column">
      <header className="d-flex flex-column gap-5 border-bottom px-7 py-6">
        <div className="d-flex flex-wrap align-items-start justify-content-between gap-3">
          <div>
            <h1 className="h3 mb-1">Acme Cloud</h1>
            <p className="fg-3 mb-0">Usage for the workspace this month.</p>
          </div>
          <Button variant="outline" className="gap-2">
            <Download />
            Export
          </Button>
        </div>
        <Row gutter={4}>
          {stats.map((stat) => (
            <Col key={stat.label} span={6} lg={3}>
              <p className="fg-3 small mb-1">{stat.label}</p>
              <p className="h3 mb-2">{stat.value}</p>
              <Badge variant="outline">{stat.delta}</Badge>
            </Col>
          ))}
        </Row>
      </header>
      <main className="p-7 flex-grow-1">
        <div className="bg-1 rounded-7 h-100" style={{ minHeight: "12rem" }} />
      </main>
    </div>
  );
}
