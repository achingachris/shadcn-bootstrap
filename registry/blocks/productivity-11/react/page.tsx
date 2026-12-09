"use client";

import { useState } from "react";
import { Download, Trash2, Upload } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Col, Row } from "@/components/ui/grid";
import { Image } from "@/components/ui/image";

interface Asset {
  id: string;
  name: string;
  type: string;
  size: string;
  updated: string;
}

const assets: Asset[] = [
  { id: "m1", name: "hero-light.svg", type: "SVG", size: "18 KB", updated: "Today" },
  { id: "m2", name: "hero-dark.svg", type: "SVG", size: "18 KB", updated: "Today" },
  { id: "m3", name: "og-card.png", type: "PNG", size: "240 KB", updated: "Yesterday" },
  { id: "m4", name: "placeholder.svg", type: "SVG", size: "4 KB", updated: "Mon" },
  { id: "m5", name: "avatar-amara.jpg", type: "JPG", size: "96 KB", updated: "Mon" },
  { id: "m6", name: "pipeline-diagram.png", type: "PNG", size: "312 KB", updated: "Sun" },
];

export default function Page() {
  const [selected, setSelected] = useState<string[]>(["m1"]);
  const [focusId, setFocusId] = useState("m1");
  const focused = assets.find((asset) => asset.id === focusId) ?? assets[0];

  const toggle = (id: string, checked: boolean) => {
    setSelected((prev) => (checked ? [...prev, id] : prev.filter((item) => item !== id)));
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "78rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Assets</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Media library
          </h1>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <Button type="button" size="sm" variant="outline" disabled={selected.length === 0}>
            <Download size={14} aria-hidden="true" />
            Download
          </Button>
          <Button type="button" size="sm" variant="outline" disabled={selected.length === 0}>
            <Trash2 size={14} aria-hidden="true" />
            Delete
          </Button>
          <Button type="button" size="sm">
            <Upload size={14} aria-hidden="true" />
            Upload
          </Button>
        </div>
      </header>

      <Row className="g-4">
        <Col lg={8}>
          <div className="d-flex align-items-center justify-content-between mb-3">
            <p className="fg-3 small mb-0">{selected.length} selected</p>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => setSelected(selected.length === assets.length ? [] : assets.map((a) => a.id))}
            >
              {selected.length === assets.length ? "Clear" : "Select all"}
            </Button>
          </div>
          <Row className="g-3">
            {assets.map((asset) => {
              const isSelected = selected.includes(asset.id);
              const isFocused = focusId === asset.id;
              return (
                <Col key={asset.id} sm={6} md={4}>
                  <article
                    className={`border p-3 h-100 d-flex flex-column gap-3 ${isFocused ? "bg-1" : ""}`}
                    style={{ borderRadius: "var(--radius)", borderColor: isSelected ? "var(--foreground)" : undefined }}
                  >
                    <div className="d-flex align-items-start justify-content-between gap-2">
                      <Checkbox
                        checked={isSelected}
                        onCheckedChange={(checked) => toggle(asset.id, checked)}
                        aria-label={`Select ${asset.name}`}
                      />
                      <Badge variant="outline">{asset.type}</Badge>
                    </div>
                    <button
                      type="button"
                      className="border-0 bg-transparent p-0 text-start"
                      onClick={() => setFocusId(asset.id)}
                      style={{ cursor: "pointer" }}
                    >
                      <div
                        className="bg-body border mb-2 d-flex align-items-center justify-content-center"
                        style={{ aspectRatio: "4 / 3", borderRadius: "calc(var(--radius) * 0.75)" }}
                      >
                        <Image src="/placeholder.svg" alt="" width={48} height={48} />
                      </div>
                      <p className="small fw-medium mb-0 text-truncate">{asset.name}</p>
                      <p className="fg-3 mb-0" style={{ fontSize: "0.75rem" }}>
                        {asset.size}
                      </p>
                    </button>
                  </article>
                </Col>
              );
            })}
          </Row>
        </Col>

        <Col lg={4}>
          <aside className="border p-4 d-flex flex-column gap-3" style={{ borderRadius: "var(--radius)" }}>
            <h2 className="h6 mb-0">Details</h2>
            <div
              className="bg-1 border d-flex align-items-center justify-content-center"
              style={{ aspectRatio: "4 / 3", borderRadius: "var(--radius)" }}
            >
              <Image src="/placeholder.svg" alt="" width={72} height={72} />
            </div>
            <div>
              <p className="fw-medium mb-1">{focused.name}</p>
              <p className="fg-3 small mb-0">
                {focused.type} · {focused.size} · Updated {focused.updated}
              </p>
            </div>
            <dl className="row small mb-0 g-2">
              <dt className="col-4 fg-3">Path</dt>
              <dd className="col-8 mb-0 font-monospace">/media/{focused.name}</dd>
              <dt className="col-4 fg-3">Used in</dt>
              <dd className="col-8 mb-0">3 pages</dd>
            </dl>
          </aside>
        </Col>
      </Row>
    </main>
  );
}
