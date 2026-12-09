"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Label } from "@/components/ui/label";

import styles from "./page.module.css";

export default function Page() {
  const [visible, setVisible] = useState(true);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  return (
    <main className="min-vh-100">
      <div
        className="px-7 py-11"
        style={{
          background: "linear-gradient(180deg, color-mix(in oklch, var(--foreground) 4%, transparent), transparent)",
        }}
      >
        <div className="mx-auto" style={{ maxWidth: "40rem" }}>
          <p className="fg-3 small mb-2">Acme</p>
          <h1 className="mb-3" style={{ letterSpacing: "-0.04em", fontSize: "clamp(2rem, 4vw, 2.75rem)" }}>
            Ship product updates without the noise.
          </h1>
          <p className="fg-3 mb-5" style={{ maxWidth: "30rem" }}>
            Marketing page backdrop for the consent banner. Essential cookies stay on; the rest are optional.
          </p>
          <Button>Start free trial</Button>
        </div>
      </div>

      {visible ? (
        <div className={styles.banner} role="dialog" aria-labelledby="cookie-title" aria-describedby="cookie-desc">
          <h2 id="cookie-title" className="h6 mb-2">
            Cookies on this site
          </h2>
          <p id="cookie-desc" className="small fg-3 mb-4">
            We use essential cookies to keep you signed in. Analytics and marketing cookies are optional.
          </p>
          <div className="d-flex flex-wrap gap-2">
            <Button
              size="sm"
              onClick={() => {
                setAnalytics(true);
                setMarketing(true);
                setVisible(false);
              }}
            >
              Accept all
            </Button>
            <Button size="sm" variant="outline" onClick={() => setVisible(false)}>
              Essential only
            </Button>
            <Dialog id="overlay-18-prefs">
              <DialogTrigger asChild>
                <Button size="sm" variant="ghost">
                  Preferences
                </Button>
              </DialogTrigger>
              <DialogContent style={{ width: "min(100%, 26rem)" }}>
                <DialogHeader>
                  <DialogTitle>Cookie preferences</DialogTitle>
                  <DialogDescription>Essential cookies cannot be turned off.</DialogDescription>
                </DialogHeader>
                <div className="d-flex flex-column gap-4">
                  <Field orientation="horizontal">
                    <Checkbox id="cookie-essential" checked disabled />
                    <div>
                      <FieldLabel htmlFor="cookie-essential">Essential</FieldLabel>
                      <FieldDescription>Session, security, and load balancing.</FieldDescription>
                    </div>
                  </Field>
                  <Field orientation="horizontal">
                    <Checkbox
                      id="cookie-analytics"
                      checked={analytics}
                      onCheckedChange={(checked) => setAnalytics(Boolean(checked))}
                    />
                    <div>
                      <Label htmlFor="cookie-analytics">Analytics</Label>
                      <FieldDescription>Helps us see which docs pages are useful.</FieldDescription>
                    </div>
                  </Field>
                  <Field orientation="horizontal">
                    <Checkbox
                      id="cookie-marketing"
                      checked={marketing}
                      onCheckedChange={(checked) => setMarketing(Boolean(checked))}
                    />
                    <div>
                      <Label htmlFor="cookie-marketing">Marketing</Label>
                      <FieldDescription>Used for retargeting on partner sites.</FieldDescription>
                    </div>
                  </Field>
                </div>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button
                      type="button"
                      onClick={() => setVisible(false)}
                    >
                      Save preferences
                    </Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      ) : (
        <div className="position-fixed bottom-0 end-0 m-4">
          <Button size="sm" variant="outline" onClick={() => setVisible(true)}>
            Show cookie banner
          </Button>
        </div>
      )}
    </main>
  );
}
