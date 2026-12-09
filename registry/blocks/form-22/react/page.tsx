"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import styles from "./page.module.css";

const swatches = ["#0a0a0a", "#2563eb", "#16a34a", "#dc2626", "#ca8a04", "#7c3aed"];

function luminance(hex: string) {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return 0;
  const rgb = [0, 2, 4].map((i) => {
    const channel = parseInt(clean.slice(i, i + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function contrast(hex: string, against: number) {
  const l = luminance(hex);
  const lighter = Math.max(l, against);
  const darker = Math.min(l, against);
  return (lighter + 0.05) / (darker + 0.05);
}

export default function Page() {
  const [color, setColor] = useState("#2563eb");
  const ratioOnWhite = useMemo(() => contrast(color, 1), [color]);
  const ratioOnBlack = useMemo(() => contrast(color, 0), [color]);
  const valid = /^#[0-9a-fA-F]{6}$/.test(color);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "28rem" }}>
      <header>
        <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
          Accent color
        </h1>
        <p className="fg-3 mb-0">Pick a swatch or enter a hex value.</p>
      </header>

      <div className="d-flex flex-wrap gap-2" role="group" aria-label="Swatches">
        {swatches.map((swatch) => (
          <button
            key={swatch}
            type="button"
            className={styles.swatch}
            style={{ background: swatch }}
            aria-label={swatch}
            aria-pressed={color.toLowerCase() === swatch.toLowerCase()}
            onClick={() => setColor(swatch)}
          />
        ))}
      </div>

      <Field>
        <FieldLabel htmlFor="hex">Hex</FieldLabel>
        <div className="d-flex gap-2">
          <Input
            id="hex"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            spellCheck={false}
            aria-invalid={valid ? undefined : true}
          />
          <input
            type="color"
            aria-label="Color picker"
            value={valid ? color : "#000000"}
            onChange={(e) => setColor(e.target.value)}
            style={{ width: "3rem", height: "2.5rem", padding: 0, border: "1px solid var(--border)", borderRadius: "var(--radius)", background: "transparent" }}
          />
        </div>
        {!valid ? <FieldDescription className="text-danger">Use a 6-digit hex like #2563eb.</FieldDescription> : null}
      </Field>

      <div className={styles.preview} style={{ background: valid ? color : "var(--bg-1)", color: ratioOnWhite >= 4.5 ? "#fff" : "#000" }}>
        <p className="mb-1 fw-medium" style={{ color: "inherit" }}>
          Sample label
        </p>
        <p className="small mb-0" style={{ color: "inherit", opacity: 0.85 }}>
          Contrast vs white: {ratioOnWhite.toFixed(2)} · vs black: {ratioOnBlack.toFixed(2)}
        </p>
      </div>

      <p className="small fg-3 mb-0">
        Aim for 4.5:1 against the surface you place text on.{" "}
        {ratioOnWhite >= 4.5 || ratioOnBlack >= 4.5 ? "This color clears AA on at least one." : "Try a darker or lighter accent."}
      </p>

      <Button type="button" className="align-self-start" disabled={!valid}>
        Apply accent
      </Button>
    </main>
  );
}
