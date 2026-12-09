"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Col, Row } from "@/components/ui/grid";

const hubs = [
  { id: "us-east", city: "New York", region: "us-east-1", x: 26, y: 38, latency: "22 ms", status: "Healthy", nodes: 14 },
  { id: "eu-west", city: "Frankfurt", region: "eu-west-1", x: 52, y: 31, latency: "34 ms", status: "Elevated", nodes: 12 },
  { id: "af-east", city: "Nairobi", region: "af-east-1", x: 58, y: 63, latency: "41 ms", status: "Healthy", nodes: 6 },
  { id: "ap-south", city: "Singapore", region: "ap-south-1", x: 78, y: 58, latency: "29 ms", status: "Healthy", nodes: 10 },
];

export default function Page() {
  const [activeId, setActiveId] = useState("eu-west");
  const active = hubs.find((h) => h.id === activeId) ?? hubs[0];

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "72rem" }}>
      <header>
        <p className="fg-3 small mb-1">Edge PoPs</p>
        <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
          Map with markers
        </h1>
      </header>

      <Row className="g-4">
        <Col lg={8}>
          <div
            className="border bg-1 position-relative overflow-hidden"
            style={{ height: "22rem", borderRadius: "var(--radius)" }}
            role="region"
            aria-label="Global edge node map"
          >
            <svg width="100%" height="100%" viewBox="0 0 800 360" preserveAspectRatio="none" aria-hidden="true">
              {[72, 144, 216, 288].map((y) => (
                <line key={y} x1="0" y1={y} x2="800" y2={y} stroke="var(--border)" strokeDasharray="4 4" />
              ))}
              {[160, 320, 480, 640].map((x) => (
                <line key={x} x1={x} y1="0" x2={x} y2="360" stroke="var(--border)" strokeDasharray="4 4" />
              ))}
              <path
                d="M110,95 L235,88 L260,150 L210,195 L145,165 Z M375,78 L495,72 L525,135 L435,145 L390,115 Z M415,160 L495,165 L510,255 L445,270 L405,215 Z M560,115 L705,120 L710,225 L600,235 L555,175 Z"
                fill="color-mix(in oklch, var(--foreground) 8%, transparent)"
                stroke="var(--border)"
              />
            </svg>

            {hubs.map((hub) => {
              const selected = hub.id === active.id;
              return (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => setActiveId(hub.id)}
                  aria-pressed={selected}
                  aria-label={`${hub.city} (${hub.region})`}
                  className="position-absolute border d-inline-flex align-items-center gap-1 px-2 py-1 small"
                  style={{
                    left: `${hub.x}%`,
                    top: `${hub.y}%`,
                    transform: "translate(-50%, -50%)",
                    borderRadius: "9999px",
                    cursor: "pointer",
                    background: selected ? "var(--foreground)" : "var(--background)",
                    color: selected ? "var(--background)" : "var(--foreground)",
                  }}
                >
                  <MapPin size={13} aria-hidden="true" />
                  <span className="fw-medium">{hub.city}</span>
                </button>
              );
            })}
          </div>
        </Col>

        <Col lg={4}>
          <aside className="border p-4 h-100 d-flex flex-column justify-content-between gap-4" style={{ borderRadius: "var(--radius)" }}>
            <div>
              <div className="d-flex align-items-center justify-content-between mb-2">
                <span className="font-monospace small fg-3">{active.region}</span>
                <Badge variant={active.status === "Elevated" ? "destructive" : "secondary"}>{active.status}</Badge>
              </div>
              <h2 className="h4 mb-3">{active.city}</h2>
              <dl className="mb-0 small d-flex flex-column gap-2 border-top pt-3">
                <div className="d-flex justify-content-between">
                  <dt className="fg-3 fw-normal">Median latency</dt>
                  <dd className="mb-0 font-monospace">{active.latency}</dd>
                </div>
                <div className="d-flex justify-content-between">
                  <dt className="fg-3 fw-normal">Active nodes</dt>
                  <dd className="mb-0 font-monospace">{active.nodes}</dd>
                </div>
              </dl>
            </div>
            <p className="fg-3 small mb-0">Select any marker on the map to inspect edge cluster telemetry.</p>
          </aside>
        </Col>
      </Row>
    </main>
  );
}
