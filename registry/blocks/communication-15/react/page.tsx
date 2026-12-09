"use client";

import { useEffect, useState } from "react";
import { Mic, MicOff, Phone, PhoneOff } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

type Phase = "incoming" | "active" | "ended";

export default function Page() {
  const [phase, setPhase] = useState<Phase>("incoming");
  const [muted, setMuted] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (phase !== "active") return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  const clock = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column align-items-center justify-content-center gap-4 text-center" style={{ maxWidth: "24rem", minHeight: "28rem" }}>
      <Avatar style={{ width: "5rem", height: "5rem" }}>
        <AvatarFallback style={{ fontSize: "1.5rem" }}>ML</AvatarFallback>
      </Avatar>
      <div>
        <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>Mei Lin</h1>
        <p className="fg-3 mb-0">
          {phase === "incoming" && "Incoming voice call"}
          {phase === "active" && clock}
          {phase === "ended" && "Call ended"}
        </p>
      </div>

      {phase === "incoming" ? (
        <div className="d-flex gap-3">
          <Button type="button" variant="destructive" size="lg" aria-label="Decline" onClick={() => setPhase("ended")}>
            <PhoneOff size={18} aria-hidden="true" />
            Decline
          </Button>
          <Button type="button" size="lg" aria-label="Accept" onClick={() => { setPhase("active"); setSeconds(0); }}>
            <Phone size={18} aria-hidden="true" />
            Accept
          </Button>
        </div>
      ) : null}

      {phase === "active" ? (
        <div className="d-flex gap-3">
          <Button type="button" variant="outline" size="icon" aria-pressed={muted} aria-label={muted ? "Unmute" : "Mute"} onClick={() => setMuted((v) => !v)}>
            {muted ? <MicOff size={18} /> : <Mic size={18} />}
          </Button>
          <Button type="button" variant="destructive" size="icon" aria-label="End call" onClick={() => setPhase("ended")}>
            <PhoneOff size={18} />
          </Button>
        </div>
      ) : null}

      {phase === "ended" ? (
        <div className="d-flex flex-column gap-2">
          <p className="fg-3 small mb-0">Duration {clock === "00:00" ? "0:00" : clock}</p>
          <Button type="button" onClick={() => { setPhase("incoming"); setSeconds(0); setMuted(false); }}>
            Simulate another call
          </Button>
        </div>
      ) : null}
    </main>
  );
}
