"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

import styles from "./page.module.css";

const stops = [
  { id: "s1", name: "Central Depot", eta: "3 min", status: "On time" },
  { id: "s2", name: "Harbor Bridge", eta: "11 min", status: "Boarding" },
  { id: "s3", name: "Museum Row", eta: "18 min", status: "On time" },
  { id: "s4", name: "West Gate", eta: "26 min", status: "Delayed" },
];

export default function Page() {
  const [view, setView] = useState("list");

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-4 bg-1">
      <div className={styles.frame} role="group" aria-label="Phone preview">
        <header className="px-3 pt-3 pb-2 border-bottom">
          <p className="fg-3 small mb-1">Transit</p>
          <h1 className="h5 mb-3" style={{ letterSpacing: "-0.03em" }}>
            Line 4 arrivals
          </h1>
          <ToggleGroup
            type="single"
            value={view}
            onValueChange={(value) => {
              if (value) setView(value);
            }}
            variant="outline"
            spacing={0}
            className="w-100"
            aria-label="View mode"
          >
            <ToggleGroupItem value="list" className="flex-fill">
              List
            </ToggleGroupItem>
            <ToggleGroupItem value="map" className="flex-fill">
              Map
            </ToggleGroupItem>
          </ToggleGroup>
        </header>

        {view === "list" ? (
          <div className={styles.listPane}>
            <ul className="list-unstyled mb-0 px-3">
              {stops.map((stop, index) => (
                <li
                  key={stop.id}
                  className={`py-3 d-flex align-items-center justify-content-between gap-3 ${index > 0 ? "border-top" : ""}`}
                >
                  <div>
                    <p className="mb-0 fw-medium">{stop.name}</p>
                    <p className="fg-3 small mb-0">{stop.eta}</p>
                  </div>
                  <Badge variant={stop.status === "Delayed" ? "destructive" : "secondary"}>
                    {stop.status}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className={styles.mapPane} role="img" aria-label="Map of Line 4 stops">
            <div className={styles.mapCard}>
              <div className="d-flex align-items-center gap-2 mb-1">
                <MapPin size={16} aria-hidden="true" />
                <span className="fw-medium">Harbor Bridge</span>
              </div>
              <p className="fg-3 small mb-0">Next arrival in 11 minutes · Boarding</p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
