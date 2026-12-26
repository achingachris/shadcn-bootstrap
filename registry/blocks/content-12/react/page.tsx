"use client";

import { useState } from "react";
import { Pause, Play, RotateCcw, RotateCw } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Image } from "@/components/ui/image";

const speeds = [0.75, 1, 1.25, 1.5, 2] as const;
const DURATION = 48 * 60 + 12;

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function Page() {
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(12 * 60 + 40);
  const [speed, setSpeed] = useState<(typeof speeds)[number]>(1);

  function skip(delta: number) {
    setPosition((current) => Math.min(DURATION, Math.max(0, current + delta)));
  }

  return (
    <main className="px-7 py-11">
      <div className="mx-auto" style={{ maxWidth: "56rem" }}>
        <Row gutter={6}>
          <Col span={12} lg={5}>
            <div className="border p-4 d-flex flex-column gap-4">
              <Image
                fluid
                src="/placeholder.svg"
                alt=""
                className="w-100 object-fit-cover border"
                style={{ aspectRatio: "1" }}
              />
              <div>
                <Badge variant="outline" className="mb-2">
                  Episode 48
                </Badge>
                <h1 className="h4 mb-1" style={{ letterSpacing: "-0.02em" }}>
                  Measuring a reading column
                </h1>
                <p className="fg-3 small mb-0">Design Systems Weekly · May 12, 2026</p>
              </div>

              <div className="d-flex flex-column gap-2">
                <Progress value={(position / DURATION) * 100} aria-label="Episode progress" />
                <div className="d-flex justify-content-between small fg-3 font-tabular-nums">
                  <span>{formatTime(position)}</span>
                  <span>{formatTime(DURATION)}</span>
                </div>
              </div>

              <div className="d-flex align-items-center justify-content-center gap-2">
                <Button type="button" variant="outline" size="icon" aria-label="Skip back 15 seconds" onClick={() => skip(-15)}>
                  <RotateCcw aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  size="icon"
                  aria-label={playing ? "Pause" : "Play"}
                  onClick={() => setPlaying((value) => !value)}
                >
                  {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
                </Button>
                <Button type="button" variant="outline" size="icon" aria-label="Skip forward 30 seconds" onClick={() => skip(30)}>
                  <RotateCw aria-hidden="true" />
                </Button>
              </div>

              <div className="d-flex flex-wrap justify-content-center gap-1" role="group" aria-label="Playback speed">
                {speeds.map((value) => (
                  <Button
                    key={value}
                    type="button"
                    size="sm"
                    variant={speed === value ? "default" : "outline"}
                    aria-pressed={speed === value}
                    onClick={() => setSpeed(value)}
                  >
                    {value}x
                  </Button>
                ))}
              </div>
            </div>
          </Col>

          <Col span={12} lg={7}>
            <h2 className="h5 mb-3">Show notes</h2>
            <ol className="d-flex flex-column gap-3 ps-4 mb-0">
              <li>
                <Button type="button" variant="ghost" size="sm" className="p-0 align-baseline" onClick={() => setPosition(90)}>
                  <span className="font-tabular-nums me-2">1:30</span>
                  Why line length still matters on wide screens
                </Button>
              </li>
              <li>
                <Button type="button" variant="ghost" size="sm" className="p-0 align-baseline" onClick={() => setPosition(760)}>
                  <span className="font-tabular-nums me-2">12:40</span>
                  Captions that work as a table of figures
                </Button>
              </li>
              <li>
                <Button type="button" variant="ghost" size="sm" className="p-0 align-baseline" onClick={() => setPosition(1680)}>
                  <span className="font-tabular-nums me-2">28:00</span>
                  Footnotes versus sidebars
                </Button>
              </li>
            </ol>
            <Separator className="my-4" />
            <p className="mb-0" style={{ maxWidth: "36rem" }}>
              Guests walk through a published article and mark where the measure breaks. Links from the episode
              land in the resources list after the credits.
            </p>
          </Col>
        </Row>
      </div>
    </main>
  );
}
