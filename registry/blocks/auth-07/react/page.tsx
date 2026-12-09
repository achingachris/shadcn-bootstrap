"use client";

import { useState } from "react";
import { Clock, Fingerprint, LogOut } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import styles from "./page.module.css";

export default function Page() {
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  return (
    <main className={styles.stage}>
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.bar} />
        <div className={styles.grid}>
          <div className={styles.pane} />
          <div className={styles.pane} />
          <div className={styles.pane} />
        </div>
      </div>

      <section
        className="position-relative w-100 bg-body border p-5 md:p-7 d-flex flex-column gap-4"
        style={{ maxWidth: "26rem", borderRadius: "calc(var(--radius) + 4px)" }}
      >
        <div className="d-flex align-items-center justify-content-between gap-2">
          <Badge variant="outline" className="d-inline-flex align-items-center gap-1">
            <Clock size={12} aria-hidden="true" />
            Session expired
          </Badge>
          <span className="fg-3 small">Idle 30m</span>
        </div>

        <div className="d-flex align-items-center gap-3 border-top border-bottom py-3">
          <Avatar>
            <AvatarFallback>AO</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="mb-0 fw-medium">Amina Okonkwo</p>
            <p className="fg-3 small mb-0 text-truncate">amina@northwind.com</p>
          </div>
        </div>

        {unlocked ? (
          <div role="status" className="d-flex flex-column gap-3">
            <h1 className="h4 mb-0" style={{ letterSpacing: "-0.03em" }}>
              Session restored
            </h1>
            <p className="fg-3 small mb-0">Your unsaved draft on Q3 Launch Brief is still intact.</p>
            <div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setUnlocked(false);
                  setPassword("");
                }}
              >
                Lock again
              </Button>
            </div>
          </div>
        ) : (
          <form
            className="d-flex flex-column gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              setUnlocked(true);
            }}
          >
            <div>
              <h1 className="h4 mb-1" style={{ letterSpacing: "-0.03em" }}>
                Confirm it is still you
              </h1>
              <p className="fg-3 small mb-0">
                For security, Northwind locks inactive sessions. Your draft is saved locally.
              </p>
            </div>

            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="reauth-password">Password</FieldLabel>
                <Input
                  id="reauth-password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
                <FieldDescription>Password managers and paste are supported.</FieldDescription>
              </Field>
            </FieldGroup>

            <div className="d-flex flex-column gap-2">
              <Button type="submit" className="w-100">
                Unlock workspace
              </Button>
              <Button type="button" variant="outline" className="w-100" onClick={() => setUnlocked(true)}>
                <Fingerprint size={15} aria-hidden="true" />
                Unlock with passkey
              </Button>
            </div>

            <div className="border-top pt-3 d-flex align-items-center justify-content-between small">
              <span className="fg-3">Not Amina?</span>
              <a href="#" className="d-inline-flex align-items-center gap-1 fg-body">
                <LogOut size={14} aria-hidden="true" />
                Switch account
              </a>
            </div>
          </form>
        )}
      </section>
    </main>
  );
}
