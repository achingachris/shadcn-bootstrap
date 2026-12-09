"use client";

import { useState, type CSSProperties } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Field, FieldLabel } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const accents = [
  { id: "neutral", label: "Neutral" },
  { id: "blue", label: "Blue" },
  { id: "green", label: "Green" },
  { id: "orange", label: "Orange" },
] as const;

export default function Page() {
  const [theme, setTheme] = useState("system");
  const [accent, setAccent] = useState("neutral");
  const [density, setDensity] = useState("comfortable");

  const previewPad = density === "compact" ? "p-3" : density === "spacious" ? "p-5" : "p-4";

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto" style={{ maxWidth: "58rem" }}>
      <header className="border-bottom pb-4 mb-5">
        <p className="fg-3 small mb-1">Settings</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Appearance
        </h1>
        <p className="fg-3 mb-0">Theme, accent color, and density. Preview updates as you choose.</p>
      </header>

      <Row className="g-5">
        <Col span={12} lg={5} className="d-flex flex-column gap-5">
          <Field>
            <FieldLabel className="mb-3">Theme</FieldLabel>
            <RadioGroup value={theme} onValueChange={setTheme} aria-label="Theme" className="d-flex flex-column gap-2">
              {[
                { value: "light", label: "Light", note: "Always use the light palette" },
                { value: "dark", label: "Dark", note: "Always use the dark palette" },
                { value: "system", label: "System", note: "Follow the OS preference" },
              ].map((option) => (
                <div key={option.value} className="radio-group-item d-flex align-items-start gap-3 border p-3" style={{ borderRadius: "var(--radius)" }}>
                  <RadioGroupItem value={option.value} id={`theme-${option.value}`} className="mt-1" />
                  <div>
                    <Label htmlFor={`theme-${option.value}`} className="fw-medium">
                      {option.label}
                    </Label>
                    <p className="fg-3 small mb-0">{option.note}</p>
                  </div>
                </div>
              ))}
            </RadioGroup>
          </Field>

          <Field>
            <FieldLabel className="mb-3">Accent</FieldLabel>
            <div className="d-flex flex-wrap gap-2" role="group" aria-label="Accent color">
              {accents.map((item) => (
                <Button
                  key={item.id}
                  type="button"
                  size="sm"
                  variant={accent === item.id ? "default" : "outline"}
                  onClick={() => setAccent(item.id)}
                  aria-pressed={accent === item.id}
                >
                  {item.label}
                </Button>
              ))}
            </div>
          </Field>

          <Field>
            <FieldLabel className="mb-3">Density</FieldLabel>
            <RadioGroup
              value={density}
              onValueChange={setDensity}
              aria-label="Density"
              className="d-flex flex-wrap gap-2"
            >
              {[
                { value: "compact", label: "Compact" },
                { value: "comfortable", label: "Comfortable" },
                { value: "spacious", label: "Spacious" },
              ].map((option) => (
                <div key={option.value} className="radio-group-item d-flex align-items-center gap-2">
                  <RadioGroupItem value={option.value} id={`density-${option.value}`} />
                  <Label htmlFor={`density-${option.value}`}>{option.label}</Label>
                </div>
              ))}
            </RadioGroup>
          </Field>
        </Col>

        <Col span={12} lg={7}>
          <div
            className="border h-100 d-flex flex-column gap-3"
            style={{
              borderRadius: "var(--radius)",
              background: theme === "dark" ? "var(--foreground)" : "var(--background)",
              color: theme === "dark" ? "var(--background)" : "inherit",
            }}
          >
            <div className={`border-bottom ${previewPad}`}>
              <p className="small mb-1" style={{ opacity: 0.7 }}>
                Live preview
              </p>
              <h2 className="h4 mb-0" style={{ letterSpacing: "-0.03em", color: "inherit" }}>
                Northwind workspace
              </h2>
            </div>
            <div className={`${previewPad} d-flex flex-column gap-3`}>
              <div className="d-flex flex-wrap align-items-center gap-2">
                <Badge variant="outline">Accent: {accent}</Badge>
                <Badge variant="secondary">{theme} theme</Badge>
                <Badge variant="outline">{density}</Badge>
              </div>
              <p className="mb-0 small" style={{ opacity: 0.8 }}>
                Buttons, tables, and sidebars use this density. Accent paints primary actions and focus rings.
              </p>
              <div className="d-flex flex-wrap gap-2">
                <Button
                  type="button"
                  size={density === "compact" ? "sm" : "default"}
                  style={
                    theme === "dark"
                      ? ({
                          "--bs-btn-color": "var(--foreground)",
                          "--bs-btn-bg": "var(--background)",
                          "--bs-btn-border-color": "var(--background)",
                          "--bs-btn-hover-color": "var(--foreground)",
                          "--bs-btn-hover-bg": "var(--background)",
                          "--bs-btn-hover-border-color": "var(--background)",
                        } as CSSProperties)
                      : undefined
                  }
                >
                  Primary action
                </Button>
                <Button type="button" variant="outline" size={density === "compact" ? "sm" : "default"}>
                  Secondary
                </Button>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </main>
  );
}
