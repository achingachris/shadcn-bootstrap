"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";

import styles from "./page.module.css";

export default function Page() {
  const [textSize, setTextSize] = useState(100);
  const [contrast, setContrast] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "40rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Accessibility</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Reading and motion
        </h1>
        <p className="fg-3 mb-0">Adjust text size, contrast, and animation for this device.</p>
      </header>

      <div className="d-flex flex-column gap-4">
        <Field>
          <FieldLabel htmlFor="a11y-text">Text size · {textSize}%</FieldLabel>
          <Slider
            id="a11y-text"
            min={90}
            max={140}
            step={5}
            value={textSize}
            onValueChange={(value) => {
              setTextSize(value);
              setSaved(false);
            }}
          />
          <FieldDescription>Applies to body copy in the preview below.</FieldDescription>
        </Field>

        <div className="d-flex align-items-center justify-content-between gap-3 border-top pt-4">
          <div>
            <p id="a11y-contrast" className="mb-0 fw-medium">
              Higher contrast
            </p>
            <p className="fg-3 small mb-0">Invert the preview surface for stronger type contrast.</p>
          </div>
          <Switch
            checked={contrast}
            onCheckedChange={(checked) => {
              setContrast(checked);
              setSaved(false);
            }}
            aria-labelledby="a11y-contrast"
          />
        </div>

        <div className="d-flex align-items-center justify-content-between gap-3 border-top pt-4">
          <div>
            <p id="a11y-motion" className="mb-0 fw-medium">
              Reduce motion
            </p>
            <p className="fg-3 small mb-0">Turn off short transitions in the preview.</p>
          </div>
          <Switch
            checked={reduceMotion}
            onCheckedChange={(checked) => {
              setReduceMotion(checked);
              setSaved(false);
            }}
            aria-labelledby="a11y-motion"
          />
        </div>
      </div>

      <section
        className={`${styles.preview} ${contrast ? styles.previewContrast : ""} ${reduceMotion ? styles.previewMotionOff : ""}`}
        style={{ fontSize: `${textSize}%` }}
        aria-label="Preview"
      >
        <h2 className="h5 mb-2" style={{ letterSpacing: "-0.02em" }}>
          Sample paragraph
        </h2>
        <p className="mb-0">
          Reviews, invoices, and status updates should stay readable at every size. Motion stays short when it is on.
        </p>
      </section>

      <div className="d-flex align-items-center gap-3">
        <Button type="button" onClick={() => setSaved(true)}>
          Save settings
        </Button>
        {saved ? (
          <span className="fg-3 small" role="status">
            Saved for this device.
          </span>
        ) : null}
      </div>
    </main>
  );
}
