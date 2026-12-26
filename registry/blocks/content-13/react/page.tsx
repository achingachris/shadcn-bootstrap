"use client";

import { useState, type CSSProperties } from "react";
import { Pause, Play, SkipBack, SkipForward } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Separator } from "@/components/ui/separator";
import { Image } from "@/components/ui/image";

const tracks = [
  { id: "1", title: "Opening theme", artist: "Acme Ensemble", length: "2:14" },
  { id: "2", title: "Measure twice", artist: "Okello", length: "3:48" },
  { id: "3", title: "Hairline rules", artist: "North Studio", length: "4:02" },
  { id: "4", title: "Footnote waltz", artist: "Desk Quartet", length: "3:21" },
  { id: "5", title: "Closing credits", artist: "Acme Ensemble", length: "2:55" },
];

export default function Page() {
  const [currentId, setCurrentId] = useState("2");
  const [playing, setPlaying] = useState(true);

  const currentIndex = tracks.findIndex((track) => track.id === currentId);
  const current = tracks[currentIndex] ?? tracks[0]!;
  const queue = tracks.filter((track) => track.id !== current.id);

  function playAt(offset: number) {
    const next = tracks[(currentIndex + offset + tracks.length) % tracks.length];
    if (!next) return;
    setCurrentId(next.id);
    setPlaying(true);
  }

  return (
    <main className="px-7 py-11">
      <div className="mx-auto" style={{ maxWidth: "56rem" }}>
        <Row gutter={6}>
          <Col span={12} lg={5}>
            <div
              className="p-5 d-flex flex-column gap-4"
              style={{ background: "var(--foreground)", color: "var(--background)" }}
            >
              <Badge
                variant="outline"
                className="align-self-start"
                style={{ borderColor: "color-mix(in oklab, var(--background) 40%, transparent)", color: "inherit" }}
              >
                Now playing
              </Badge>
              <Image
                fluid
                src="/placeholder.svg"
                alt=""
                className="w-100 object-fit-cover"
                style={{ aspectRatio: "1", border: "1px solid color-mix(in oklab, var(--background) 25%, transparent)" }}
              />
              <div>
                <h1 className="h4 mb-1" style={{ letterSpacing: "-0.02em", color: "inherit" }}>
                  {current.title}
                </h1>
                <p className="mb-0" style={{ opacity: 0.75 }}>
                  {current.artist}
                </p>
              </div>
              <div className="d-flex align-items-center justify-content-center gap-2">
                <Button
                  type="button"
                  size="icon"
                  variant="outline"
                  aria-label="Previous track"
                  onClick={() => playAt(-1)}
                  style={{
                    "--bs-btn-color": "var(--background)",
                    "--bs-btn-bg": "transparent",
                    "--bs-btn-border-color": "color-mix(in oklab, var(--background) 45%, transparent)",
                    "--bs-btn-hover-color": "var(--background)",
                    "--bs-btn-hover-bg": "color-mix(in oklab, var(--background) 12%, transparent)",
                    "--bs-btn-hover-border-color": "var(--background)",
                  } as CSSProperties}
                >
                  <SkipBack aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  size="icon"
                  aria-label={playing ? "Pause" : "Play"}
                  onClick={() => setPlaying((value) => !value)}
                  style={{
                    "--bs-btn-color": "var(--foreground)",
                    "--bs-btn-bg": "var(--background)",
                    "--bs-btn-border-color": "var(--background)",
                    "--bs-btn-hover-color": "var(--foreground)",
                    "--bs-btn-hover-bg": "color-mix(in oklab, var(--background) 90%, var(--foreground))",
                    "--bs-btn-hover-border-color": "var(--background)",
                  } as CSSProperties}
                >
                  {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
                </Button>
                <Button
                  type="button"
                  size="icon"
                  variant="outline"
                  aria-label="Next track"
                  onClick={() => playAt(1)}
                  style={{
                    "--bs-btn-color": "var(--background)",
                    "--bs-btn-bg": "transparent",
                    "--bs-btn-border-color": "color-mix(in oklab, var(--background) 45%, transparent)",
                    "--bs-btn-hover-color": "var(--background)",
                    "--bs-btn-hover-bg": "color-mix(in oklab, var(--background) 12%, transparent)",
                    "--bs-btn-hover-border-color": "var(--background)",
                  } as CSSProperties}
                >
                  <SkipForward aria-hidden="true" />
                </Button>
              </div>
            </div>
          </Col>

          <Col span={12} lg={7}>
            <div className="d-flex align-items-baseline justify-content-between gap-3 mb-3">
              <h2 className="h5 mb-0">Up next</h2>
              <p className="fg-3 small mb-0">{queue.length} in queue</p>
            </div>
            <ul className="list-unstyled d-flex flex-column mb-0">
              {queue.map((track, index) => (
                <li key={track.id}>
                  <Button
                    type="button"
                    variant="ghost"
                    className="w-100 justify-content-between px-2 py-3"
                    onClick={() => {
                      setCurrentId(track.id);
                      setPlaying(true);
                    }}
                  >
                    <span className="d-flex align-items-center gap-3 text-start min-w-0">
                      <span className="fg-3 font-tabular-nums" style={{ width: "1.25rem" }}>
                        {index + 1}
                      </span>
                      <span className="d-flex flex-column min-w-0">
                        <span className="fw-semibold text-truncate">{track.title}</span>
                        <span className="fg-3 small text-truncate">{track.artist}</span>
                      </span>
                    </span>
                    <span className="fg-3 small font-tabular-nums">{track.length}</span>
                  </Button>
                  {index < queue.length - 1 ? <Separator /> : null}
                </li>
              ))}
            </ul>
          </Col>
        </Row>
      </div>
    </main>
  );
}
