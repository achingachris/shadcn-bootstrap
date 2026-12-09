"use client";

import { useState, type CSSProperties } from "react";
import { Mic, MicOff, MonitorUp, PhoneOff, Video, VideoOff } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import styles from "./page.module.css";

const people = [
  { id: "1", name: "You", initials: "YA", self: true },
  { id: "2", name: "Mei Lin", initials: "ML" },
  { id: "3", name: "Samir", initials: "SR" },
  { id: "4", name: "Elena", initials: "EV" },
  { id: "5", name: "Jon", initials: "JP" },
  { id: "6", name: "Amina", initials: "AK" },
];

export default function Page() {
  const [mic, setMic] = useState(true);
  const [cam, setCam] = useState(true);
  const [sharing, setSharing] = useState(false);
  const [ended, setEnded] = useState(false);

  if (ended) {
    return (
      <main className="p-7 d-flex flex-column align-items-center justify-content-center gap-3" style={{ minHeight: "28rem" }}>
        <h1 className="h3 mb-0">Call ended</h1>
        <p className="fg-3 mb-0">You were in Design critique for 24 minutes.</p>
        <Button type="button" onClick={() => setEnded(false)}>Rejoin</Button>
      </main>
    );
  }

  return (
    <main className="p-4 md:p-7">
      <div className={styles.stage}>
        <div>
          <div className="px-3 pt-3 d-flex align-items-center justify-content-between" style={{ color: "inherit" }}>
            <div>
              <h1 className="h6 mb-0" style={{ color: "inherit" }}>Design critique</h1>
              <p className="small mb-0" style={{ color: "inherit", opacity: 0.7 }}>24:18</p>
            </div>
            {sharing ? <Badge style={{ color: "inherit", borderColor: "currentColor" }}>Sharing screen</Badge> : null}
          </div>
          <div className={styles.grid} role="list" aria-label="Participants">
            {people.map((p) => (
              <div key={p.id} className={styles.tile} role="listitem" aria-label={p.name}>
                <div className="d-flex flex-column align-items-center gap-2" style={{ color: "inherit" }}>
                  <Avatar>
                    <AvatarFallback>{p.initials}</AvatarFallback>
                  </Avatar>
                  <span className="small" style={{ color: "inherit" }}>
                    {p.name}
                    {p.self && !cam ? " · camera off" : ""}
                    {p.self && !mic ? " · muted" : ""}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.controls}>
          <Button
            type="button"
            size="icon"
            variant="outline"
            aria-pressed={!mic}
            aria-label={mic ? "Mute microphone" : "Unmute microphone"}
            onClick={() => setMic((v) => !v)}
            style={{ "--bs-btn-color": "var(--background)", "--bs-btn-bg": "transparent", "--bs-btn-border-color": "color-mix(in oklab, var(--background) 40%, transparent)", "--bs-btn-hover-color": "var(--background)", "--bs-btn-hover-bg": "color-mix(in oklab, var(--background) 12%, transparent)", "--bs-btn-hover-border-color": "var(--background)" } as CSSProperties}
          >
            {mic ? <Mic size={18} /> : <MicOff size={18} />}
          </Button>
          <Button
            type="button"
            size="icon"
            variant="outline"
            aria-pressed={!cam}
            aria-label={cam ? "Turn camera off" : "Turn camera on"}
            onClick={() => setCam((v) => !v)}
            style={{ "--bs-btn-color": "var(--background)", "--bs-btn-bg": "transparent", "--bs-btn-border-color": "color-mix(in oklab, var(--background) 40%, transparent)", "--bs-btn-hover-color": "var(--background)", "--bs-btn-hover-bg": "color-mix(in oklab, var(--background) 12%, transparent)", "--bs-btn-hover-border-color": "var(--background)" } as CSSProperties}
          >
            {cam ? <Video size={18} /> : <VideoOff size={18} />}
          </Button>
          <Button
            type="button"
            size="icon"
            variant="outline"
            aria-pressed={sharing}
            aria-label="Share screen"
            onClick={() => setSharing((v) => !v)}
            style={{ "--bs-btn-color": "var(--background)", "--bs-btn-bg": "transparent", "--bs-btn-border-color": "color-mix(in oklab, var(--background) 40%, transparent)", "--bs-btn-hover-color": "var(--background)", "--bs-btn-hover-bg": "color-mix(in oklab, var(--background) 12%, transparent)", "--bs-btn-hover-border-color": "var(--background)" } as CSSProperties}
          >
            <MonitorUp size={18} />
          </Button>
          <Button type="button" size="icon" variant="destructive" aria-label="Leave call" onClick={() => setEnded(true)}>
            <PhoneOff size={18} />
          </Button>
        </div>
      </div>
    </main>
  );
}
