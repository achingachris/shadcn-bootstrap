"use client";

import { useEffect, useState } from "react";
import { Wifi, WifiOff } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

type NetState = "offline" | "reconnecting" | "online";

export default function Page() {
  const [state, setState] = useState<NetState>("offline");

  useEffect(() => {
    if (state !== "reconnecting") return;
    const timer = window.setTimeout(() => setState("online"), 1200);
    return () => window.clearTimeout(timer);
  }, [state]);

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "42rem" }}>
      <header>
        <p className="fg-3 small mb-1">Connectivity</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Offline banner
        </h1>
        <p className="fg-3 mb-0">Surface lost connectivity, then confirm when the session returns.</p>
      </header>

      {state === "offline" ? (
        <Alert variant="destructive">
          <AlertTitle className="d-flex align-items-center gap-2">
            <WifiOff size={16} aria-hidden="true" />
            You are offline
          </AlertTitle>
          <AlertDescription>
            Changes stay on this device until a connection returns. Cached pages remain readable.
          </AlertDescription>
        </Alert>
      ) : null}

      {state === "reconnecting" ? (
        <Alert>
          <AlertTitle className="d-flex align-items-center gap-2">
            <Wifi size={16} aria-hidden="true" />
            Reconnecting
          </AlertTitle>
          <AlertDescription>Checking the network and syncing queued edits.</AlertDescription>
        </Alert>
      ) : null}

      {state === "online" ? (
        <Alert>
          <AlertTitle className="d-flex align-items-center gap-2">
            <Wifi size={16} aria-hidden="true" />
            Back online
          </AlertTitle>
          <AlertDescription>Connection restored. Queued changes finished syncing.</AlertDescription>
        </Alert>
      ) : null}

      <div className="border-top pt-4 d-flex flex-wrap gap-2">
        <Button type="button" variant="outline" onClick={() => setState("offline")}>
          Simulate offline
        </Button>
        <Button
          type="button"
          onClick={() => setState("reconnecting")}
          disabled={state === "reconnecting" || state === "online"}
        >
          Reconnect
        </Button>
        <Button type="button" variant="ghost" onClick={() => setState("offline")}>
          Reset
        </Button>
      </div>

      <section className="border rounded-4 p-4">
        <h2 className="h5 mb-2">Draft brief</h2>
        <p className="fg-3 small mb-0">
          Local content stays available while offline so the page does not feel empty.
        </p>
      </section>
    </main>
  );
}
