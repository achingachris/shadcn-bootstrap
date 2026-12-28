import { Activity, Cpu, HardDrive, Server } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Col, Row } from "@/components/ui/grid";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const telemetry = [
  { label: "Global uptime", value: "99.98%", note: "30-day rolling SLA", icon: Activity },
  { label: "API p95 latency", value: "138 ms", note: "Target under 200 ms", icon: Server },
  { label: "Cluster CPU", value: "44%", note: "32 nodes healthy", icon: Cpu },
  { label: "Error rate", value: "0.08%", note: "5xx over 24h", icon: HardDrive },
];

const regions = [
  { id: "us-east-1", location: "Virginia", latency: "84 ms", cpu: 41, status: "Healthy" },
  { id: "eu-west-1", location: "Frankfurt", latency: "192 ms", cpu: 78, status: "Elevated" },
  { id: "ap-south-1", location: "Singapore", latency: "118 ms", cpu: 36, status: "Healthy" },
  { id: "sa-east-1", location: "Sao Paulo", latency: "134 ms", cpu: 29, status: "Healthy" },
];

export default function Page() {
  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "70rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-2">
        <div>
          <p className="fg-3 small mb-1">Infrastructure</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            System health
          </h1>
        </div>
        <Badge variant="outline">All critical checks passing</Badge>
      </header>

      <Row className="g-3">
        {telemetry.map((item) => {
          const Icon = item.icon;
          return (
            <Col key={item.label} span={6} lg={3}>
              <article className="border p-4 h-100 d-flex flex-column gap-2" style={{ borderRadius: "var(--radius)" }}>
                <div className="d-flex align-items-center justify-content-between fg-3 small">
                  <span>{item.label}</span>
                  <Icon size={14} aria-hidden="true" />
                </div>
                <strong className="h3 mb-0" style={{ letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>
                  {item.value}
                </strong>
                <span className="fg-3 small">{item.note}</span>
              </article>
            </Col>
          );
        })}
      </Row>

      <div className="border" style={{ borderRadius: "var(--radius)" }}>
        <Table aria-label="Regions">
          <TableHeader>
            <TableRow>
              <TableHead>Region</TableHead>
              <TableHead>Location</TableHead>
              <TableHead className="text-end">p95 latency</TableHead>
              <TableHead style={{ minWidth: "10rem" }}>CPU utilization</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {regions.map((region) => (
              <TableRow key={region.id}>
                <TableCell className="font-monospace small fw-medium">{region.id}</TableCell>
                <TableCell>{region.location}</TableCell>
                <TableCell className="text-end font-monospace">{region.latency}</TableCell>
                <TableCell>
                  <div className="d-flex align-items-center gap-2">
                    <Progress value={region.cpu} aria-label={`${region.id} CPU ${region.cpu}%`} />
                    <span className="fg-3 small font-monospace">{region.cpu}%</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={region.status === "Elevated" ? "destructive" : "outline"}>{region.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </main>
  );
}
