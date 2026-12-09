"use client";

import { useState } from "react";
import { ArrowRight, Bell, Camera, Check, MapPin } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type PermissionState = "pending" | "allowed" | "skipped";

const items = [
  {
    id: "notifications",
    icon: Bell,
    title: "Notifications",
    reason: "Alert you when a reviewer approves a brief or mentions you on a line.",
    detail: "No marketing messages. Quiet hours follow your timezone.",
  },
  {
    id: "location",
    icon: MapPin,
    title: "Location",
    reason: "Set your working timezone automatically when you travel between offices.",
    detail: "City-level only. Never shared with external guests.",
  },
  {
    id: "camera",
    icon: Camera,
    title: "Camera",
    reason: "Record short walkthrough clips directly inside a project review.",
    detail: "Only active while you explicitly press Record.",
  },
] as const;

type PermissionId = (typeof items)[number]["id"];

export default function Page() {
  const [states, setStates] = useState<Record<PermissionId, PermissionState>>({
    notifications: "allowed",
    location: "pending",
    camera: "pending",
  });
  const [saved, setSaved] = useState(false);

  const allowedCount = Object.values(states).filter((value) => value === "allowed").length;

  const setPermission = (id: PermissionId, next: PermissionState) => {
    setSaved(false);
    setStates((current) => ({ ...current, [id]: next }));
  };

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <section className="w-100 d-flex flex-column gap-5" style={{ maxWidth: "46rem" }}>
        <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
          <div style={{ maxWidth: "30rem" }}>
            <p className="fg-3 small mb-2">Device permissions</p>
            <h1
              className="mb-2"
              style={{
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                letterSpacing: "-0.04em",
                lineHeight: 1.04,
              }}
            >
              Turn on what helps, leave the rest off.
            </h1>
            <p className="fg-3 mb-0">
              Every permission is optional and can be revoked anytime from browser or workspace settings.
            </p>
          </div>
          <span className="fg-3 small" style={{ fontVariantNumeric: "tabular-nums" }}>
            {allowedCount} of {items.length} enabled
          </span>
        </header>

        <ul className="list-unstyled mb-0">
          {items.map((item) => {
            const Icon = item.icon;
            const status = states[item.id];
            return (
              <li
                key={item.id}
                className="border-top py-4 d-flex flex-column md:flex-row align-items-start md:align-items-center justify-content-between gap-4"
              >
                <div className="d-flex align-items-start gap-3">
                  <span
                    className="d-inline-flex align-items-center justify-content-center border bg-1 flex-shrink-0 mt-1"
                    style={{ width: "2.5rem", height: "2.5rem", borderRadius: "var(--radius)" }}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <div className="d-flex align-items-center gap-2 mb-1">
                      <h2 className="h5 mb-0">{item.title}</h2>
                      <Badge variant={status === "allowed" ? "default" : "outline"}>
                        {status === "allowed" ? "Allowed" : status === "skipped" ? "Not now" : "Not set"}
                      </Badge>
                    </div>
                    <p className="mb-1 small">{item.reason}</p>
                    <p className="fg-3 small mb-0">{item.detail}</p>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2 flex-shrink-0">
                  <Button
                    type="button"
                    size="sm"
                    variant={status === "allowed" ? "secondary" : "default"}
                    onClick={() => setPermission(item.id, "allowed")}
                  >
                    {status === "allowed" ? (
                      <>
                        <Check size={14} aria-hidden="true" />
                        Allowed
                      </>
                    ) : (
                      "Allow"
                    )}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setPermission(item.id, "skipped")}
                  >
                    Not now
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>

        <footer className="border-top pt-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
          {saved ? (
            <p role="status" className="mb-0 small fw-medium">
              Preferences saved ({allowedCount} enabled). You can change these later in Settings.
            </p>
          ) : (
            <Button
              type="button"
              variant="ghost"
              className="px-0"
              onClick={() => {
                setStates({ notifications: "skipped", location: "skipped", camera: "skipped" });
                setSaved(true);
              }}
            >
              Skip all for now
            </Button>
          )}
          <Button type="button" onClick={() => setSaved(true)}>
            Continue
            <ArrowRight size={15} aria-hidden="true" />
          </Button>
        </footer>
      </section>
    </main>
  );
}
