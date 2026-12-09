"use client";

import { useState } from "react";
import { MapPin, Navigation, Star } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import styles from "./page.module.css";

type Snap = "peek" | "half" | "full";

const places = [
  { id: "p1", name: "Harbor Roasters", meta: "Cafe · 0.2 mi", rating: "4.8" },
  { id: "p2", name: "Pier Market", meta: "Groceries · 0.4 mi", rating: "4.5" },
  { id: "p3", name: "North Lookout", meta: "Park · 0.7 mi", rating: "4.9" },
  { id: "p4", name: "Lantern Books", meta: "Shop · 0.9 mi", rating: "4.6" },
];

const snapClass: Record<Snap, string> = {
  peek: styles.sheetPeek,
  half: styles.sheetHalf,
  full: styles.sheetFull,
};

export default function Page() {
  const [snap, setSnap] = useState<Snap>("half");

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-4 bg-1">
      <div className={styles.frame} aria-label="Phone preview">
        <div className={styles.map} aria-hidden="true">
          <div className={styles.pin}>
            <MapPin size={16} />
          </div>
          <div className="position-absolute top-0 start-0 end-0 p-3 d-flex justify-content-between gap-2">
            <Badge variant="secondary">Live map</Badge>
            <Button type="button" size="icon-sm" variant="secondary" aria-label="Recenter map">
              <Navigation size={14} aria-hidden="true" />
            </Button>
          </div>
        </div>

        <section
          className={`${styles.sheet} ${snapClass[snap]}`}
          aria-label="Nearby places"
          aria-expanded={snap !== "peek"}
        >
          <div className={styles.handle} aria-hidden="true" />
          <div className="px-3 pb-2 d-flex align-items-center justify-content-between gap-2">
            <div>
              <h1 className="h6 mb-0">Nearby</h1>
              <p className="fg-3 small mb-0">4 places within a mile</p>
            </div>
            <div className="d-flex gap-2" role="group" aria-label="Sheet height">
              {(["peek", "half", "full"] as Snap[]).map((level) => (
                <Button
                  key={level}
                  type="button"
                  size="sm"
                  variant={snap === level ? "default" : "outline"}
                  aria-pressed={snap === level}
                  onClick={() => setSnap(level)}
                >
                  {level}
                </Button>
              ))}
            </div>
          </div>

          <div className={`${styles.sheetBody} px-3 pb-4`}>
            <ul className="list-unstyled mb-0">
              {places.map((place, index) => (
                <li
                  key={place.id}
                  className={`py-3 d-flex align-items-center justify-content-between gap-3 ${index > 0 ? "border-top" : ""}`}
                >
                  <div>
                    <p className="mb-0 fw-medium">{place.name}</p>
                    <p className="fg-3 small mb-0">{place.meta}</p>
                  </div>
                  <span className="d-inline-flex align-items-center gap-1 small">
                    <Star size={14} aria-hidden="true" />
                    {place.rating}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
