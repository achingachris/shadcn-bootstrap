"use client";

import { useEffect, useState } from "react";
import { Home, Settings, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

import styles from "./page.module.css";

export default function Page() {
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(12);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    setReady(false);
    setProgress(12);
    const tick = window.setInterval(() => {
      setProgress((value) => {
        if (value >= 100) {
          window.clearInterval(tick);
          setReady(true);
          return 100;
        }
        return value + 18;
      });
    }, 280);
    return () => window.clearInterval(tick);
  }, [cycle]);

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-4 bg-1">
      <div className={styles.frame} role="group" aria-label="Phone preview">
        <div
          className={`${styles.splash} ${ready ? styles.splashHidden : ""}`}
          aria-hidden={ready}
          role="status"
        >
          <div className={styles.mark} style={{ color: "inherit" }}>
            N
          </div>
          <div className="text-center">
            <p className="h4 mb-1" style={{ color: "inherit", letterSpacing: "-0.03em" }}>
              Northwind
            </p>
            <p className="small mb-0" style={{ color: "inherit", opacity: 0.72 }}>
              Preparing your workspace
            </p>
          </div>
          <div className="w-100" style={{ maxWidth: "12rem" }}>
            <Progress value={Math.min(progress, 100)} aria-label="Loading progress" />
          </div>
        </div>

        <div className={styles.app}>
          <header className="px-3 py-3 border-bottom">
            <p className="fg-3 small mb-0">Good afternoon</p>
            <h1 className="h5 mb-0" style={{ letterSpacing: "-0.03em" }}>
              Home
            </h1>
          </header>
          <div className="flex-fill overflow-auto px-3 py-4">
            <p className="mb-3">Your dashboards, inbox, and team notes are ready.</p>
            <Button type="button" className="w-100 mb-2">
              Open today&apos;s brief
            </Button>
            <Button type="button" variant="outline" className="w-100" onClick={() => setCycle((n) => n + 1)}>
              Replay splash
            </Button>
          </div>
          <nav className="border-top px-3 py-2 d-flex justify-content-around" aria-label="Primary">
            <Button type="button" variant="ghost" size="sm" aria-current="page">
              <Home size={16} aria-hidden="true" />
              Home
            </Button>
            <Button type="button" variant="ghost" size="sm">
              <User size={16} aria-hidden="true" />
              Profile
            </Button>
            <Button type="button" variant="ghost" size="sm">
              <Settings size={16} aria-hidden="true" />
              Settings
            </Button>
          </nav>
        </div>
      </div>
    </main>
  );
}
